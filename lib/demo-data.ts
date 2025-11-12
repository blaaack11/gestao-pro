"use client"

export interface DemoUser {
  id: number
  username: string
  email: string
  token: string
}

export interface DemoDashboard {
  kpis: {
    total_mes: number
    novos_repasses_7_dias: number
    percent_change: number
  }
  charts: {
    evolucao: {
      labels: string[]
      data: number[]
    }
    dist_banco: {
      labels: string[]
      data: number[]
    }
  }
}

export interface DemoRepasse {
  id: number
  banco_origem: string
  banco_destino: string
  valor: number
  data_transferencia: string
  status: string
  descricao: string
}

export interface DemoNotaFiscal {
  id: number
  numero: string
  fornecedor: string
  valor: number
  data_emissao: string
  arquivo_url: string
}

export const DEMO_USER: DemoUser = {
  id: 1,
  username: "demo",
  email: "demo@gestao.pro",
  token: "demo-token-12345",
}

export const DEMO_DASHBOARD: DemoDashboard = {
  kpis: {
    total_mes: 125400.5,
    novos_repasses_7_dias: 3,
    percent_change: 28.5,
  },
  charts: {
    evolucao: {
      labels: ["01/11", "05/11", "10/11", "12/11"],
      data: [98000, 105200, 112400, 125400.5],
    },
    dist_banco: {
      labels: ["Banco do Brasil", "Caixa Econômica", "Santander", "Itaú", "Bradesco"],
      data: [35000, 28500, 24000, 21000, 16900.5],
    },
  },
}

export const DEMO_REPASSES: DemoRepasse[] = [
  {
    id: 1,
    banco_origem: "Banco do Brasil",
    banco_destino: "Caixa Econômica",
    valor: 15000.0,
    data_transferencia: "2024-11-10",
    status: "Concluído",
    descricao: "Transferência para pagamento de folha",
  },
  {
    id: 2,
    banco_origem: "Santander",
    banco_destino: "Itaú",
    valor: 8500.5,
    data_transferencia: "2024-11-09",
    status: "Concluído",
    descricao: "Pagamento de fornecedor",
  },
  {
    id: 3,
    banco_origem: "Bradesco",
    banco_destino: "Banco do Brasil",
    valor: 22000.0,
    data_transferencia: "2024-11-08",
    status: "Concluído",
    descricao: "Aplicação em investimento",
  },
  {
    id: 4,
    banco_origem: "Caixa Econômica",
    banco_destino: "Santander",
    valor: 5200.0,
    data_transferencia: "2024-11-07",
    status: "Pendente",
    descricao: "Transferência agendada",
  },
  {
    id: 5,
    banco_origem: "Itaú",
    banco_destino: "Bradesco",
    valor: 12750.25,
    data_transferencia: "2024-11-06",
    status: "Concluído",
    descricao: "Retirada de aplicação",
  },
]

export const DEMO_NOTAS_FISCAIS: DemoNotaFiscal[] = [
  {
    id: 1,
    numero: "NF-2024-001",
    fornecedor: "Empresa ABC Ltda",
    valor: 5400.0,
    data_emissao: "2024-11-10",
    arquivo_url: "/sample-invoice-1.pdf",
  },
  {
    id: 2,
    numero: "NF-2024-002",
    fornecedor: "Fornecedor XYZ",
    valor: 3200.5,
    data_emissao: "2024-11-09",
    arquivo_url: "/sample-invoice-2.pdf",
  },
  {
    id: 3,
    numero: "NF-2024-003",
    fornecedor: "Serviços Gerais",
    valor: 1800.0,
    data_emissao: "2024-11-08",
    arquivo_url: "/sample-invoice-3.pdf",
  },
]

export const DEMO_BANCOS = [
  { id: 1, nome: "Banco do Brasil" },
  { id: 2, nome: "Caixa Econômica" },
  { id: 3, nome: "Santander" },
  { id: 4, nome: "Itaú" },
  { id: 5, nome: "Bradesco" },
]
