export class ColumnsService {
  private readonly baseURL: string

  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL + '/lists'
  }

  async getColumnsByBoardId(boardId: string) {
    const cachedData = this.getColumnsFromCache(boardId)

    if (cachedData) return cachedData

    const response = await fetch(`${this.baseURL}/board/${boardId}`, {})

    const data = await response.json()
    this.cacheData(boardId, data.data)
    return data.data
  }

  async createColumn(payload: any, boardId: string) {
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

  async updateColumnById(column: any) {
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

  getColumnsFromCache(boardId: string) {
    const cachedData = localStorage.getItem(boardId)
    const parsedData = cachedData ? JSON.parse(cachedData) : null

    return parsedData ?? null
  }

  cacheData(boardId: string, columns: any[]) {
    localStorage.setItem(boardId, JSON.stringify(columns))
  }
}
