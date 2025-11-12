"use server"

const DJANGO_API_URL = process.env.DJANGO_API_URL || "http://localhost:8000"

interface FetchOptions extends RequestInit {
  token?: string
}

async function djangoFetch<T>(endpoint: string, options?: FetchOptions): Promise<T> {
  const url = `${DJANGO_API_URL}${endpoint}`
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  }

  if (options?.token) {
    headers["Authorization"] = `Token ${options.token}`
  }

  const response = await fetch(url, {
    ...options,
    headers: { ...headers, ...options?.headers },
  })

  if (!response.ok) {
    throw new Error(`Django Error: ${response.statusText}`)
  }

  return response.json()
}

export async function getDashboard(token: string) {
  return djangoFetch("/api/dashboard/", { token })
}

export async function getRepasses(token: string) {
  return djangoFetch("/api/repasses/", { token })
}

export async function createRepasse(token: string, data: any) {
  return djangoFetch("/api/repasses/", {
    token,
    method: "POST",
    body: JSON.stringify(data),
  })
}

export async function updateRepasse(token: string, id: number, data: any) {
  return djangoFetch(`/api/repasses/${id}/`, {
    token,
    method: "PATCH",
    body: JSON.stringify(data),
  })
}

export async function deleteRepasse(token: string, id: number) {
  return djangoFetch(`/api/repasses/${id}/`, {
    token,
    method: "DELETE",
  })
}

export async function getInvoices(token: string) {
  return djangoFetch("/api/notas-fiscais/", { token })
}

export async function uploadInvoice(token: string, formData: FormData) {
  const url = `${DJANGO_API_URL}/api/notas-fiscais/`
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Token ${token}`,
    },
    body: formData,
  })

  if (!response.ok) {
    throw new Error(`Upload Error: ${response.statusText}`)
  }

  return response.json()
}

export async function authenticateUser(username: string, password: string) {
  return djangoFetch("/api/token/", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  })
}
