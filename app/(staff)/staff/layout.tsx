import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow-semi-condensed/700.css";
import "@fontsource-variable/noto-sans-sinhala";
import "@fontsource-variable/noto-sans-tamil";
import "@/app/globals.css";
import "@/app/staff.css";
import type { Metadata } from "next";
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: { default: "Staff", template: "%s | Staff" }, robots: { index: false } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="staff">{children}</body></html>;
}
