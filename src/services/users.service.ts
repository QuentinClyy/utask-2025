export default class UserService {
  private readonly baseURL: string

  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL + '/users'
  }

  async login(username: string) {
    const cached = localStorage.getItem(username)
    if (cached) {
      try {
        localStorage.setItem('CurrentUser', cached)
        return JSON.parse(cached)
      } catch {
        localStorage.removeItem(username)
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

    const data = await response.json()
    localStorage.setItem(username, JSON.stringify(data.data))
    localStorage.setItem('CurrentUser', JSON.stringify(data.data))
    return data.data
  }

  logout() {
    localStorage.removeItem('CurrentUser')
  }

  getCurrentUser() {
    const cached = localStorage.getItem('CurrentUser')
    return cached ? JSON.parse(cached) : null
  }
}
