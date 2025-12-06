import { authFetch } from '../util/http.util'

export default class AuthService {
  private readonly baseURL: string
  private readonly tokenKey: string = 'UTASK_SESSION_TOKEN'
  private readonly currentUserKey: string = 'UTASK_CURRENT_USER'

  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL
  }

  async login(userEmail: string, userPassword: string): Promise<void> {
    const response = await fetch(`${this.baseURL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: userEmail,
        password: userPassword,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Login failed: ${response.status} ${errorText}`)
    }

    const data = await response.json()
    localStorage.setItem(this.tokenKey, data.token)
    localStorage.setItem(this.currentUserKey, JSON.stringify(data.data))
    return data.data
  }

  async register(username: string, userEmail: string, userPassword: string): Promise<void> {
    const response = await fetch(`${this.baseURL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: userEmail,
        password: userPassword,
        username: username,
      })
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Register failed: ${response.status} ${errorText}`)
    }

    return
  }

  async logout() {
    const response = await authFetch(`${this.baseURL}/logout`, {
      method: 'POST'
    })

    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`)
    }

    localStorage.removeItem(this.currentUserKey)
    localStorage.removeItem(this.tokenKey)
  }

  getCurrentUser() {
    const cached = localStorage.getItem(this.currentUserKey)
    return cached ? JSON.parse(cached) : null
  }
}
