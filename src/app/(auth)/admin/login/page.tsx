import { redirect } from "next/navigation";
import { AdminLogin } from "@/components/admin-login";
import { getAdminSession } from "@/lib/auth";

export default async function LoginPage() {
  if (await getAdminSession()) redirect("/admin");
  return <main className="admin-body"><div className="admin-shell"><AdminLogin /></div></main>;
}
