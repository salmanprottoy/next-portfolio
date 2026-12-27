import { NextResponse } from "next/server";
import { resume, siteConfig } from "@/app/data/Data";

export const dynamic = "force-static";

export function GET() {
  return NextResponse.redirect(new URL(resume.link, siteConfig.siteUrl), {
    status: 302,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
