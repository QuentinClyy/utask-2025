export class ColumnsService {
  private readonly baseURL: string

  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL + '/lists'
  }

  async getColumnsByBoardId(boardId: string) {
    const response = await fetch(`${this.baseURL}/board/${boardId}`, {})

    return await response.json()
  }
}
