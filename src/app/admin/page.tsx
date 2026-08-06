import Link from "next/link";
import { listRecords, resourceLabels, resources } from "@/lib/admin-data";

export default async function AdminDashboard() {
  const recordCounts = await Promise.all(resources.map(async (resource) => [resource, (await listRecords(resource)).length] as const));
  return (
    <section className="admin-panel">
      <h1>Operational dashboard</h1>
      <p>Manage current content, intake, localization settings, users, download artifacts, and search metadata.</p>
      <table className="admin-table"><thead><tr><th>Surface</th><th>Visible records</th><th>Action</th></tr></thead><tbody>{recordCounts.map(([resource, count]) => <tr key={resource}><td>{resourceLabels[resource]}</td><td>{count}</td><td><Link href={`/admin/${resource}`}>Manage</Link></td></tr>)}</tbody></table>
    </section>
  );
}
