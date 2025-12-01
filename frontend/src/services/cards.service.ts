export class CardsService {
  private readonly baseURL: string

  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL + '/cards'
  }

  async getCardsByColumnId(columnId: string) {
    const response = await fetch(`${this.baseURL}/list/${columnId}`, {})

    return await response.json()
  }

  async createCard(payload, columnId: string) {
    const response = await fetch(`${this.baseURL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: payload.name,
        description: payload.description,
        dueDate: payload.dueDate,
        priority: payload.priority,
        listId: columnId,
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to create card: ${response.statusText}`)
    }

    return await response.json()
  }

  async updateCardById(card) {
    const response = await fetch(`${this.baseURL}/${card.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...card,
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to update card: ${response.statusText}`)
    }

    return await response.json()
  }

  async deleteCardById(cardId: string) {
    const response = await fetch(`${this.baseURL}/${cardId}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error(`Failed to delete card: ${response.statusText}`)
    }

    return await response.json()
  }
}
