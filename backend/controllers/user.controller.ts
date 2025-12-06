import User from '../schemas/user.schema'
import { Request, Response } from 'express'
import { errorResponse } from '../entities/error.entity'

export class UserController {
  private req: Request
  private res: Response

  constructor(req: Request, res: Response) {
    this.req = req
    this.res = res
  }

  async getUserById(): Promise<void> {
    try {
      const user = await User.findById(this.req.params.id)
      this.res.json(user);
    } catch (err) {
      console.error(err)
      this.res.status(500).json(errorResponse);
    }
  }

  async deleteUserById(): Promise<void> {
    try {
      await User.findByIdAndDelete(this.req.params.id);
      this.res.json({ message: 'User deleted' });
    } catch (err) {
      console.error(err)
      this.res.status(500).json(errorResponse);
    }
  }

  async getUsers(): Promise<void> {
    const projection = { password: 0, __v: 0 };

    const safeQuery: any = {};

    const searchQuery = this.req.query.q as string;

    if (searchQuery) {
      const regex = new RegExp(searchQuery, 'i');

      safeQuery.$or = [
        { username: { $regex: regex } },
        { email: { $regex: regex } },
      ];
    }

    try {
      const users = await User.find(safeQuery, projection);

      this.res.json(users);
    } catch (err) {
      console.error(err);
      this.res.status(500).json(errorResponse);
    }
  }
}
