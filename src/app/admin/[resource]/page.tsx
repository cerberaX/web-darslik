import { notFound } from "next/navigation";
import { AdminConsole } from "@/components/admin-console";
import { can } from "@/lib/authorization";
import { getAdminSession } from "@/lib/auth";
import { createPermission, deletePermission, initialRecord, isResource, listRecords, resourcePermission } from "@/lib/admin-data";

export default async function AdminResourcePage({ params }: { params: Promise<{ resource: string }> }) {
  const { resource } = await params;
  if (!isResource(resource)) notFound();
  const session = await getAdminSession();
  if (!session) notFound();
  const create = createPermission(resource);
  return <AdminConsole resource={resource} records={await listRecords(resource)} initial={initialRecord(resource)} csrfToken={session.csrfToken} allowCreate={!!create && can(session, create)} allowUpdate={can(session, resourcePermission(resource))} allowDelete={can(session, deletePermission(resource))} />;
}
