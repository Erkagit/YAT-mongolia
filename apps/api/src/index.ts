import path from "path";
import fs from "fs";
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import session from "express-session";
import { initDb } from "./db";
import productRoutes from "./routes/products";
import inquiryRoutes from "./routes/inquiries";
import adminRoutes from "./routes/admin";
import { AppRequest, DbWrapper } from "./types";

const app = express();
const PORT = process.env.API_PORT || 4000;

// Ensure data directory
const dataDir = path.join(__dirname, "..", "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

// Middleware
app.use(
  cors({
    origin: process.env.WEB_URL || "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: process.env.SESSION_SECRET || "yat-mongolia-secret-key-change-me",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 6,
      sameSite: "lax",
    },
  })
);

// Start with async db init
(async () => {
  const db: DbWrapper = await initDb(path.join(dataDir, "app.db"));

  // Attach db to requests — BEFORE routes
  app.use((req: Request, _res: Response, next: NextFunction) => {
    (req as AppRequest).db = db;
    next();
  });

  // Routes
  app.use("/api/products", productRoutes);
  app.use("/api/inquiries", inquiryRoutes);
  app.use("/api/admin", adminRoutes);

  // Health check
  app.get("/api/health", (_req: Request, res: Response) => res.json({ ok: true }));

  app.listen(PORT, () => {
    console.log(`[API] YAT Mongolia API running on http://localhost:${PORT}`);
  });
})();
