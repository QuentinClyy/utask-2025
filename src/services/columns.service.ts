export class ColumnsService {
  private readonly baseURL: string

  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL + '/lists'
  }

  async getColumnsByBoardId(boardId: string) {
    const response = await fetch(`${this.baseURL}/board/${boardId}`, {})

    return await response.json()
  }

  async createColumn(payload, boardId: string) {
    const response = await fetch(`${this.baseURL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        boardId,
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to create column: ${response.statusText}`)
    }

    return await response.json()
  }

  async updateColumnById(column) {
    const response = await fetch(`${this.baseURL}/${column.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...column,
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to update column: ${response.statusText}`)
    }

    return await response.json()
  }

  async deleteColumnById(columnId: string) {
    const response = await fetch(`${this.baseURL}/${columnId}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error(`Failed to delete column: ${response.statusText}`)
    }

    return await response.json()
  }
}
