import { need } from "@/lib/auth";
import { logout } from "../actions";
const LINKS: [string, string, string[]][] = [
  ["/staff", "Overview", ["agent", "dispatcher"]], ["/staff/jobs", "Jobs", ["dispatcher"]], ["/staff/enquiries", "Enquiries", ["agent", "dispatcher"]], ["/staff/members", "Members", ["agent", "dispatcher"]],
  ["/staff/payments", "Payments", ["agent"]], ["/staff/carriers", "Carriers", ["dispatcher"]], ["/staff/garages", "Garages", ["dispatcher"]], ["/staff/events", "News", []], ["/staff/team", "Team", []], ["/staff/settings", "Settings", []],
];
export default async function Layout({ children }: { children: React.ReactNode }) {
  const me = await need("agent", "dispatcher");
  return <>
    <header className="bar"><div className="wrap"><b>Staff</b>
      <nav>{LINKS.filter(([, , r]) => me.role === "admin" || r.includes(me.role)).map(([h, l]) => <a key={h} href={h}>{l}</a>)}</nav>
      <a href="/staff/account">{me.name}</a><form action={logout}><button className="link">Sign out</button></form>
    </div></header>
    <main className="wrap desk">{children}</main>
  </>;
}
