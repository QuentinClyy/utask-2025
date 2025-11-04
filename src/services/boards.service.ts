export class BoardsService {
  private readonly baseURL: string

  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL + '/boards'
  }

  async getBoardById(boardId: string) {
    const response = await fetch(`${this.baseURL}/${boardId}`, {})

    return await response.json()
  }
}
