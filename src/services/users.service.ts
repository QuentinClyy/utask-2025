export default class UserService {
  private readonly baseURL: string
  USER_CACHE_KEY = 'utask_user'

  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL + '/users'
  }

  async login(username: string) {
    const cached = localStorage.getItem(this.USER_CACHE_KEY)
    if (cached) {
      try {
        return JSON.parse(cached)
      } catch {
        localStorage.removeItem(this.USER_CACHE_KEY)
      }
    }

    const response = await fetch(`${this.baseURL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Login failed: ${response.status} ${errorText}`)
    }

    const user = await response.json()
    localStorage.setItem(this.USER_CACHE_KEY, JSON.stringify(user))
    return user
  }

  logout() {
    localStorage.removeItem(this.USER_CACHE_KEY)
  }

  getCurrentUser() {
    const cached = localStorage.getItem(this.USER_CACHE_KEY)
    return cached ? JSON.parse(cached) : null
  }
}
