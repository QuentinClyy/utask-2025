import User from '../schemas/user.schema'
import { Request, Response } from 'express'
import { errorResponse } from '../entities/error.entity'
import jwt from 'jwt-simple'

export class AuthController {
  private req: Request
  private res: Response

  constructor(req: Request, res: Response) {
    this.req = req
    this.res = res
  }

  async register() {
    try {
      const exists = await User.findOne({ email: this.req.body.email });
      if (exists) return this.res.status(409).json({ message: 'Email exists' })

      await User.create(this.req.body);
      this.res.status(201).json({ message: 'User successfully created' })
    } catch (err) {
      console.error(err);
      this.res.status(500).json(errorResponse);
    }
  }

  async login() {
    try {
      const { email, password } = this.req.body;
      const user = await User.findOne({ email });

      if (!user) return this.res.status(401).json({ message: 'Invalid credentials' });
      const match = await user.matchPassword(password);
      if (!match) return this.res.status(401).json({ message: 'Invalid credentials' })

      const token = jwt.encode(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET!,
      );

      this.res.json({ token, data: user });
    } catch (err) {
      console.error(err);
      this.res.status(500).json(errorResponse);
    }
  }

  async logout() {
    this.res.json({ message: "Logged out" });
  }
}
