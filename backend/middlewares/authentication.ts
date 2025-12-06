import jwt from 'jwt-simple'
import { NextFunction, Request, Response } from 'express'

export function authenticated(req: Request, res: Response, next: NextFunction) {
  try {
    const token = req.headers.authorization;
    if (!token) return res.status(401).json({ message: "No token provided" });

    (req as any).user = jwt.decode(token, process.env.JWT_SECRET!);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}