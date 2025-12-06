import { authFetch } from '../util/http.util'

export class BoardsService {
  private readonly baseURL: string

  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL + '/boards'
  }

  async getBoardById(boardId: string) {
    const response = await authFetch(`${this.baseURL}/${boardId}`, {})

    return await response.json()
  }

  async getBoardsByUserId(userId: string) {
    const response = await authFetch(`${this.baseURL}/user/${userId}`, {})

    return await response.json()
  }

  async createBoard(payload: any, userId: string) {
    const response = await authFetch(`${this.baseURL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        userId: userId,
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to create board: ${response.statusText}`)
    }

    return await response.json()
  }

  async updateBoardById(boardId: string, board: any) {
    const response = await authFetch(`${this.baseURL}/${boardId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...board,
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to update board: ${response.statusText}`)
    }

    return await response.json()
  }

  async deleteBoardById(boardId: string) {
    const response = await authFetch(`${this.baseURL}/${boardId}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error(`Failed to delete board: ${response.statusText}`)
    }

    return await response.json()
  }
}
