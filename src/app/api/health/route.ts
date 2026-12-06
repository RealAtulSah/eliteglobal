import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    service: "elite-global-web",
    timestamp: new Date().toISOString(),
  });
}
