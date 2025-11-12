import { type NextRequest, NextResponse } from "next/server"
import { DEMO_INVOICES } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const search = searchParams.get("search")?.toLowerCase() || ""

  let invoices = DEMO_INVOICES

  if (search) {
    invoices = invoices.filter(
      (i) => i.numero.toLowerCase().includes(search) || i.fornecedor.toLowerCase().includes(search),
    )
  }

  return NextResponse.json({
    results: invoices,
    count: invoices.length,
  })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const newInvoice = {
    id: Math.max(...DEMO_INVOICES.map((i) => i.id), 0) + 1,
    ...body,
    data: new Date().toISOString().split("T")[0],
    status: "pendente",
  }
  return NextResponse.json(newInvoice, { status: 201 })
}
