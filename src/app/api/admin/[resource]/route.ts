import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { can } from "@/lib/authorization";
import { getAdminSession, recordAudit, requireAdmin } from "@/lib/auth";
import { createPermission, createRecord, deletePermission, deleteRecord, isResource, listRecords, resourcePermission, updateRecord } from "@/lib/admin-data";
import { hasSafeJsonLength } from "@/lib/request";

const payloadSchema = z.object({
  id: z.string().trim().min(1).max(100).optional(),
  data: z.unknown()
}).strict();

function notAllowed() {
  return NextResponse.json({ error: "You do not have permission for this action." }, { status: 403 });
}

async function parsePayload(request: NextRequest) {
  if (!hasSafeJsonLength(request)) return null;
  try {
    return payloadSchema.safeParse(await request.json());
  } catch {
    return null;
  }
}

function errorResponse(error: unknown) {
  if (error instanceof z.ZodError) return NextResponse.json({ error: "Invalid record fields." }, { status: 400 });
  if (error instanceof Error && ["Messages cannot be created from the administrative console.", "A password is required for a new user.", "You cannot remove your own owner access.", "At least one active owner is required.", "You cannot delete your own account.", "Setting keys cannot be renamed."].includes(error.message)) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  console.error("Administrative record operation failed", error instanceof Error ? error.message : "unknown error");
  return NextResponse.json({ error: "Record operation failed." }, { status: 500 });
}

export async function GET(_: NextRequest, context: { params: Promise<{ resource: string }> }) {
  const { resource: rawResource } = await context.params;
  if (!isResource(rawResource)) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const session = await getAdminSession();
  if (!session || !can(session, "read")) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  try {
    return NextResponse.json({ records: await listRecords(rawResource) });
  } catch {
    return NextResponse.json({ error: "Records are temporarily unavailable." }, { status: 503 });
  }
}

export async function POST(request: NextRequest, context: { params: Promise<{ resource: string }> }) {
  const { resource: rawResource } = await context.params;
  if (!isResource(rawResource)) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const permission = createPermission(rawResource);
  if (!permission) return notAllowed();
  const guard = await requireAdmin(request);
  if ("response" in guard) return guard.response;
  if (!can(guard.session, permission)) return notAllowed();
  const parsed = await parsePayload(request);
  if (!parsed?.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  try {
    const id = await createRecord(rawResource, parsed.data.data);
    await recordAudit(guard.session.userId, "admin.create", request, rawResource, id);
    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ resource: string }> }) {
  const { resource: rawResource } = await context.params;
  if (!isResource(rawResource)) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const guard = await requireAdmin(request);
  if ("response" in guard) return guard.response;
  if (!can(guard.session, resourcePermission(rawResource))) return notAllowed();
  const parsed = await parsePayload(request);
  if (!parsed?.success || !parsed.data.id) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  try {
    await updateRecord(rawResource, parsed.data.id, parsed.data.data, guard.session.userId);
    await recordAudit(guard.session.userId, "admin.update", request, rawResource, parsed.data.id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ resource: string }> }) {
  const { resource: rawResource } = await context.params;
  if (!isResource(rawResource)) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const guard = await requireAdmin(request);
  if ("response" in guard) return guard.response;
  if (!can(guard.session, deletePermission(rawResource))) return notAllowed();
  const parsed = await parsePayload(request);
  if (!parsed?.success || !parsed.data.id) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  try {
    await deleteRecord(rawResource, parsed.data.id, guard.session.userId);
    await recordAudit(guard.session.userId, "admin.delete", request, rawResource, parsed.data.id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return errorResponse(error);
  }
}
