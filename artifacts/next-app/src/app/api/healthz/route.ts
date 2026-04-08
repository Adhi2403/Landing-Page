import { HealthCheckResponse } from "@workspace/api-zod";
import { NextResponse } from "next/server";

export async function GET() {
  const data = HealthCheckResponse.parse({ status: "ok" });
  return NextResponse.json(data);
}
