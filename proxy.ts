import { NextResponse, type NextRequest } from "next/server";

const LANGS = ["si", "en", "ta"];
// Sends "/" and any address without a language to the visitor's language.
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (LANGS.includes(pathname.split("/")[1])) {
    const headers = new Headers(req.headers);
    headers.set("x-url", req.nextUrl.href); // the "not found" page reads its language from here
    return NextResponse.next({ request: { headers } });
  }
  const saved = req.cookies.get("lang")?.value ?? "";
  const url = req.nextUrl.clone();
  url.pathname = `/${LANGS.includes(saved) ? saved : "si"}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}
export const config = { matcher: ["/((?!_next|staff|api|.*\\..*).*)"] };
