import { authFetch } from '../util/http.util'

export class MessageService {
  private readonly baseURL: string

  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL + '/messages'
  }

  async getGlobalMessages(): Promise<any[]> {
    const response = await authFetch(`${this.baseURL}/global?limit=100`, {})

    if (!response.ok) {
      throw new Error(`Failed to get global messages: ${response.status}`)
    }

    const data = await response.json()
    return data.data
  }

  async getPrivateChats(): Promise<any[]> {
    const response = await authFetch(`${this.baseURL}/private/chats`, {})

    if (!response.ok) {
      throw new Error(`Failed to get private chats: ${response.status}`)
    }

    const data = await response.json()
    return data.data
  }

  async getPrivateMessages(userId: string): Promise<any> {
    const response = await authFetch(`${this.baseURL}/private/${userId}?limit=100`, {})

    if (!response.ok) {
      throw new Error(`Failed to get private messages: ${response.status}`)
    }

    const data = await response.json()
    return data.data
  }
}
