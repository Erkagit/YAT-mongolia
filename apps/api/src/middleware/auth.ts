import { Request, Response, NextFunction } from "express";

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (req.session && req.session.adminId) {
    next();
    return;
  }
  res.status(401).json({ error: "Unauthorized" });
}
