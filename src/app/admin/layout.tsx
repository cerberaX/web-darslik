import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/admin-console";
import { getAdminSession } from "@/lib/auth";

export default async function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return <main className="admin-body"><div className="admin-shell"><header className="admin-nav"><strong>CERBERA Administration</strong><span>{session.displayName} · {session.role}</span><LogoutButton csrfToken={session.csrfToken} /></header>{children}</div></main>;
}
