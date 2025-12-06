import Board from '../schemas/board.schema'
import { Request, Response } from 'express'

export class BoardController {
  private req: Request
  private res: Response

  constructor(req: Request, res: Response) {
    this.req = req
    this.res = res
  }

  async createBoard(): Promise<void> {
    try {
      const board = await Board.create(this.req.body);
      this.res.status(201).json(board);
    } catch (err) {
      this.res.status(500).json({error: 'Internal server error'});
    }
  }

  async getBoardById(): Promise<void> {
    try {
      const boards = await Board.findById(this.req.params.id);
      this.res.json(boards);
    } catch (err) {
      this.res.status(500);
    }
  }

  async getBoardsByUserId() {
    try {
      const boards = await Board.find({ userId: this.req.params.userId });
      this.res.json(boards);
    } catch (err) {
      this.res.status(500);
    }
  }

  async updateBoardById() {
    try {
      const board = await Board.findByIdAndUpdate(
        this.req.params.id,
        this.req.body,
        { new: true }
      );
      this.res.json(board);
    } catch (err) {
      this.res.status(500);
    }
  }

  async deleteBoardById() {
    try {
      await Board.findByIdAndDelete(this.req.params.id);
      this.res.json({ message: "Column deleted" });
    } catch (err) {
      this.res.status(500);
    }
  }
}