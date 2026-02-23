import { Router, Request, Response } from "express";
import type { AppRequest } from "../types";

const router = Router();

// POST /api/inquiries — public
router.post("/", (req: Request, res: Response) => {
  const appReq = req as AppRequest;
  const { productId, productName, name, phone, location, message } = req.body;
  if (!productName || !name || !phone) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }
  appReq.db.run(
    "INSERT INTO inquiries (product_id, product_name, name, phone, location, message, status, created_at) VALUES (?, ?, ?, ?, ?, ?, 'New', ?)",
    [productId || null, productName, name, phone, location || "", message || "", new Date().toISOString()]
  );
  res.json({ ok: true });
});

export default router;
