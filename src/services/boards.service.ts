export class BoardsService {
  private readonly baseURL: string

  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL + '/boards'
  }

  async getBoardById(boardId: string) {
    const response = await fetch(`${this.baseURL}/${boardId}`, {})

    return await response.json()
  }

  async getBoardsByUserId(userId: string) {
    const response = await fetch(`${this.baseURL}/user/${userId}`, {})

    return await response.json()
  }

  async createBoard(boardName: string, boardDescription: string, userId: string) {
    const response = await fetch(`${this.baseURL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: boardName,
        description: boardDescription,
        userId: userId,
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to create board: ${response.statusText}`)
    }

    return await response.json()
  }

  async deleteBoardById(boardId: string) {
    console.log(`Deleting board: ${boardId}`)

    const response = await fetch(`${this.baseURL}/${boardId}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error(`Failed to delete board: ${response.statusText}`)
    }

    return await response.json()
  }
}
