import { type NextRequest, NextResponse } from "next/server"
import { DEMO_TRANSFERS } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const search = searchParams.get("search")?.toLowerCase() || ""

  let transfers = DEMO_TRANSFERS

  if (search) {
    transfers = transfers.filter(
      (t) => t.descricao.toLowerCase().includes(search) || t.categoria.toLowerCase().includes(search),
    )
  }

  return NextResponse.json({
    results: transfers,
    count: transfers.length,
  })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const newTransfer = {
    id: Math.max(...DEMO_TRANSFERS.map((t) => t.id), 0) + 1,
    ...body,
    data: new Date().toISOString().split("T")[0],
    status: "completo",
  }
  return NextResponse.json(newTransfer, { status: 201 })
}
