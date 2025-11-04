export class CardsService {
  private readonly baseURL: string

  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL + '/cards'
  }

  async getCardsByListId(listId: string) {
    const response = await fetch(`${this.baseURL}/list/${listId}`, {})

    return await response.json()
  }
}
