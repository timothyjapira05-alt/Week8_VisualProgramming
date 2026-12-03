import { NextFunction, Request, RequestHandler, Response } from 'express';

// Meneruskan error dari async handler ke error middleware
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>
): RequestHandler {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
}
