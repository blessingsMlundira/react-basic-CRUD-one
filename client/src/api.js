export const BASE = (import.meta.env.VITE_API_BASE) || 'http://localhost:4000'

export function authHeaders(){
  const token = localStorage.getItem('token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}
