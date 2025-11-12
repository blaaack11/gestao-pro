// Dados mockados para demonstração
export const DEMO_USER = {
  id: 1,
  username: "demo",
  email: "demo@gestao.pro",
  full_name: "Usuário Demo",
}

export const DEMO_TRANSFERS = [
  {
    id: 1,
    tipo: "saida",
    descricao: "Pagamento de Fornecedor",
    valor: 5250.5,
    data: "2025-11-10",
    categoria: "Fornecedores",
    status: "completo",
  },
  {
    id: 2,
    tipo: "entrada",
    descricao: "Venda de Produtos",
    valor: 8900.0,
    data: "2025-11-09",
    categoria: "Vendas",
    status: "completo",
  },
  {
    id: 3,
    tipo: "saida",
    descricao: "Despesa Operacional",
    valor: 1200.0,
    data: "2025-11-08",
    categoria: "Operacional",
    status: "pendente",
  },
  {
    id: 4,
    tipo: "entrada",
    descricao: "Adiantamento de Cliente",
    valor: 3500.0,
    data: "2025-11-07",
    categoria: "Vendas",
    status: "completo",
  },
  {
    id: 5,
    tipo: "saida",
    descricao: "Aluguel do Escritório",
    valor: 4500.0,
    data: "2025-11-05",
    categoria: "Infraestrutura",
    status: "completo",
  },
]

export const DEMO_INVOICES = [
  {
    id: 1,
    numero: "NF-2025-001",
    fornecedor: "Distribuidor A",
    valor: 2500.0,
    data: "2025-11-10",
    vencimento: "2025-12-10",
    status: "pendente",
    arquivo: "nf-2025-001.pdf",
  },
  {
    id: 2,
    numero: "NF-2025-002",
    fornecedor: "Fornecedor B",
    valor: 1800.5,
    data: "2025-11-09",
    vencimento: "2025-11-25",
    status: "pago",
    arquivo: "nf-2025-002.pdf",
  },
  {
    id: 3,
    numero: "NF-2025-003",
    fornecedor: "Serviços C",
    valor: 950.0,
    data: "2025-11-08",
    vencimento: "2025-11-20",
    status: "atrasado",
    arquivo: "nf-2025-003.pdf",
  },
]

export const DEMO_DASHBOARD_DATA = {
  saldo_total: 45320.75,
  receitas_mes: 18900.0,
  despesas_mes: 12100.0,
  lucro_liquido: 6800.0,
  evolucao_saldo: [
    { mes: "Jul", valor: 32100 },
    { mes: "Ago", valor: 35400 },
    { mes: "Set", valor: 38900 },
    { mes: "Out", valor: 42100 },
    { mes: "Nov", valor: 45320 },
  ],
  distribuicao_despesas: [
    { categoria: "Fornecedores", valor: 5250.5 },
    { categoria: "Operacional", valor: 3200.0 },
    { categoria: "Infraestrutura", valor: 4500.0 },
    { categoria: "Outras", valor: 2150.0 },
  ],
}
