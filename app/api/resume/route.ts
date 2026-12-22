import { NextResponse } from "next/server";
import { resume } from "@/app/data/Data";

export function GET(request: Request) {
  return NextResponse.redirect(new URL(resume.link, request.url), {
    status: 302,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
