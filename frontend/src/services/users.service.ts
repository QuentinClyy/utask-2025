import { authFetch } from '../util/http.util'

export default class UserService {
  private readonly baseURL: string

  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL + '/users'
  }

  async getUsers(query?: string): Promise<any[]> {
    const response = await authFetch(`${this.baseURL}?q=${query}`, {})

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`User search failed: ${response.status} ${errorText}`)
    }

    const data = await response.json()
    return data.data
  }
}
