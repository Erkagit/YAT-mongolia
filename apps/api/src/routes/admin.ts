import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import { requireAdmin } from "../middleware/auth";
import type { AppRequest } from "../types";

const router = Router();

// POST /api/admin/login
router.post("/login", (req: Request, res: Response) => {
  const appReq = req as AppRequest;
  const { username, password } = req.body;
  if (!username || !password) {
    res.status(400).json({ error: "Missing credentials" });
    return;
  }
  const user = appReq.db.get("SELECT * FROM admin_users WHERE username = ?", [username]);
  if (!user || !bcrypt.compareSync(password, user.password_hash as string)) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }
  req.session.adminId = user.id as number;
  res.json({ ok: true });
});

// POST /api/admin/logout
router.post("/logout", (req: Request, res: Response) => {
  req.session.destroy(() => res.json({ ok: true }));
});

// GET /api/admin/me
router.get("/me", (req: Request, res: Response) => {
  res.json({ authenticated: !!(req.session && req.session.adminId) });
});

// ---- Products CRUD ----
router.get("/products", requireAdmin, (req: Request, res: Response) => {
  const appReq = req as AppRequest;
  res.json(appReq.db.all("SELECT * FROM products ORDER BY id ASC"));
});

router.post("/products", requireAdmin, (req: Request, res: Response) => {
  const appReq = req as AppRequest;
  const { name, heating_capacity_kw, power, heating_area_min, heating_area_max, price_mnt, description, image_url, status } = req.body;
  if (!name || !heating_capacity_kw || !heating_area_min || !heating_area_max || !price_mnt) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }
  const now = new Date().toISOString();
  const info = appReq.db.run(
    "INSERT INTO products (name, heating_capacity_kw, power, heating_area_min, heating_area_max, price_mnt, description, image_url, status, created_at, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
    [name, Number(heating_capacity_kw), power || "", Number(heating_area_min), Number(heating_area_max), Number(price_mnt), description || "", image_url || "", status || "In Stock", now, now]
  );
  res.json({ ok: true, id: info.lastId });
});

router.put("/products/:id", requireAdmin, (req: Request, res: Response) => {
  const appReq = req as AppRequest;
  const { name, heating_capacity_kw, power, heating_area_min, heating_area_max, price_mnt, description, image_url, status } = req.body;
  const now = new Date().toISOString();
  appReq.db.run(
    "UPDATE products SET name=?, heating_capacity_kw=?, power=?, heating_area_min=?, heating_area_max=?, price_mnt=?, description=?, image_url=?, status=?, updated_at=? WHERE id=?",
    [name, Number(heating_capacity_kw), power || "", Number(heating_area_min), Number(heating_area_max), Number(price_mnt), description || "", image_url || "", status || "In Stock", now, Number(req.params.id)]
  );
  res.json({ ok: true });
});

router.delete("/products/:id", requireAdmin, (req: Request, res: Response) => {
  const appReq = req as AppRequest;
  appReq.db.run("DELETE FROM products WHERE id = ?", [Number(req.params.id)]);
  res.json({ ok: true });
});

// ---- Inquiries ----
router.get("/inquiries", requireAdmin, (req: Request, res: Response) => {
  const appReq = req as AppRequest;
  res.json(appReq.db.all("SELECT * FROM inquiries ORDER BY datetime(created_at) DESC"));
});

router.put("/inquiries/:id", requireAdmin, (req: Request, res: Response) => {
  const appReq = req as AppRequest;
  const { status } = req.body;
  if (!status) {
    res.status(400).json({ error: "Missing status" });
    return;
  }
  appReq.db.run("UPDATE inquiries SET status = ? WHERE id = ?", [status, Number(req.params.id)]);
  res.json({ ok: true });
});

export default router;
