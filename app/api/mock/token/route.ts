import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { username, password } = body

    // Aceita qualquer usuário e senha para demonstração
    if (username && password) {
      const mockToken = `mock_jwt_${username}_${Date.now()}`
      return NextResponse.json({
        access: mockToken,
        user: {
          id: 1,
          username,
          email: `${username}@gestao.pro`,
        },
      })
    }

    return NextResponse.json({ error: "Credenciais inválidas" }, { status: 401 })
  } catch (error) {
    return NextResponse.json({ error: "Erro ao processar" }, { status: 400 })
  }
}
