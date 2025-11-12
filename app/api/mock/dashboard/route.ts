import { type NextRequest, NextResponse } from "next/server"
import { DEMO_DASHBOARD_DATA } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  return NextResponse.json(DEMO_DASHBOARD_DATA)
}
