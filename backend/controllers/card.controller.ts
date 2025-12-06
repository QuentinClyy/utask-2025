import Card from "../schemas/card.schema";
import { Request, Response } from 'express'
import { errorResponse } from '../entities/error.entity'

export class CardController {
  private req: Request
  private res: Response

  constructor(req: Request, res: Response) {
    this.req = req
    this.res = res
  }

  async createCard() {
    try {
      const card = await Card.create(this.req.body);
      this.res.status(201).json(card);
    } catch (err) {
      console.error(err)
      this.res.status(500).json(errorResponse);
    }
  }

  async getCardById() {
    try {
      const cards = await Card.findById(this.req.params.id);
      this.res.json(cards);
    } catch (err) {
      console.error(err)
      this.res.status(500).json(errorResponse);
    }
  }

  async getCardsByColumnId() {
    try {
      const cards = await Card.find({ columnId: this.req.params.columnId });
      this.res.json(cards);
    } catch (err) {
      console.error(err)
      this.res.status(500).json(errorResponse);
    }
  }

  async updateCardById() {
    try {
      const card = await Card.findByIdAndUpdate(
        this.req.params.id,
        this.req.body,
        { new: true }
      );
      this.res.json(card);
    } catch (err) {
      console.error(err)
      this.res.status(500).json(errorResponse);
    }
  }

  async deleteCardById() {
    try {
      await Card.findByIdAndDelete(this.req.params.id);
      this.res.json({ message: "Card deleted" });
    } catch (err) {
      console.error(err)
      this.res.status(500).json(errorResponse);
    }
  }
}
