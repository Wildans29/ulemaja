import { NextResponse, type NextRequest } from "next/server";
import { getTemplate } from "./invitations/registry";

// A page cannot change its HTTP status after streaming its Suspense fallback.
export function proxy(request: NextRequest) {
  const [, , slug] = request.nextUrl.pathname.split("/");
  if (getTemplate(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/_not-found", request.url), {
    status:404, headers:{"Referrer-Policy":"no-referrer","X-Robots-Tag":"noindex"},
  });
}

export const config = { matcher:["/templates/:slug","/demo/:slug"] };
