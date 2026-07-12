const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

async function request(path) {
  const res = await fetch(`${API_URL}${path}`)
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    throw new Error(data?.detail || `Request failed with status ${res.status}`)
  }
  return data
}

export function fetchCurrencies() {
  return request('/api/currencies').then((data) => data.currencies)
}

export function convertCurrency(from, to, amount) {
  const params = new URLSearchParams({ from_currency: from, to_currency: to, amount })
  return request(`/api/convert?${params.toString()}`)
}
