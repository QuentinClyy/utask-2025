import Column from '../schemas/column.schema'
import { Request, Response } from 'express'
import { errorResponse } from '../entities/error.entity'

export class ColumnController {
  private req: Request
  private res: Response

  constructor(req: Request, res: Response) {
    this.req = req
    this.res = res
  }

  async createColumn() {
    try {
      const column = await Column.create(this.req.body);
      this.res.status(201).json(column);
    } catch (err) {
      console.error(err)
      this.res.status(500).json(errorResponse)
    }
  }

  async getColumnById() {
    try {
      const columns = await Column.findById(this.req.params.id);
      this.res.json(columns);
    } catch (err) {
      console.error(err)
      this.res.status(500).json(errorResponse);
    }
  }

  async getColumnsByBoardId() {
    try {
      const columns = await Column.find({ boardId: this.req.params.boardId });
      this.res.json(columns);
    } catch (err) {
      console.error(err)
      this.res.status(500).json(errorResponse);
    }
  }

  async updateColumnById() {
    try {
      const column = await Column.findByIdAndUpdate(
        this.req.params.id,
        this.req.body,
        { new: true }
      );
      this.res.json(column);
    } catch (err) {
      console.error(err)
      this.res.status(500).json(errorResponse);
    }
  }

  async deleteColumnById() {
    try {
      await Column.findByIdAndDelete(this.req.params.id);
      this.res.json({ message: "Column deleted" });
    } catch (err) {
      console.error(err)
      this.res.status(500).json(errorResponse);
    }
  }
}
