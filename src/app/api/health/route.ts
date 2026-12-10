import { NextResponse } from "next/server";
import { getEnvironmentStatus } from "@/lib/env";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET() {
  const environment = getEnvironmentStatus();
  return NextResponse.json(
    {
      status: environment.valid ? "ok" : "misconfigured",
      service: "mintqa-web",
      phase: 2,
      timestamp: new Date().toISOString(),
      checks: {
        environment: environment.valid ? "ok" : "error",
        supabase: environment.valid && environment.supabaseConfigured ? "configured" : "not_configured",
      },
      ...(environment.valid ? {} : { error: environment.error }),
    },
    {
      status: environment.valid ? 200 : 503,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
