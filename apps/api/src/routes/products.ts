import { Router, Request, Response } from "express";
import type { AppRequest } from "../types";

const router = Router();

// GET /api/products — public
router.get("/", (req: Request, res: Response) => {
  const appReq = req as AppRequest;
  const { status } = req.query;
  const rows = status
    ? appReq.db.all("SELECT * FROM products WHERE status = ? ORDER BY id ASC", [status as string])
    : appReq.db.all("SELECT * FROM products ORDER BY id ASC");
  res.json(rows);
});

// GET /api/products/:id — public
router.get("/:id", (req: Request, res: Response) => {
  const appReq = req as AppRequest;
  const row = appReq.db.get("SELECT * FROM products WHERE id = ?", [Number(req.params.id)]);
  if (!row) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json(row);
});

export default router;
