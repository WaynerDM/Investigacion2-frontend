import axios from 'axios'
import { jwtDecode } from 'jwt-decode'

const API_BASE_URL = import.meta.env.PROD
  ? '/api'
  : import.meta.env.VITE_API_URL || 'http://waynerinvestigacion2progra.runasp.net'

export const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function login({ email, password }) {
  const { data } = await client.post('/login', {
    email,
    password,
  })

  // Esto acepta cualquier forma en que el backend devuelva el token:
  // { token: "..." }, { Token: "..." } o directamente "eyJ..."
  const token = data?.token || data?.Token || data

  if (!token) {
    throw new Error('El backend no devolvió un token válido')
  }

  return token
}

export function decodeToken(token) {
  return jwtDecode(token)
}
