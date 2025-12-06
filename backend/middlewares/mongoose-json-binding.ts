import { Request, Response, NextFunction } from 'express'

export function wrapData(req: Request, res: Response, next: NextFunction) {
  const oldJson = res.json.bind(res);

  res.json = function (body) {
    if (body && typeof body === "object" && "data" in body) {
      return oldJson(body);
    }

    return oldJson({ data: body });
  }

  next();
}