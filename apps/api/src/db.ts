import initSqlJs from "sql.js";
import type { Database } from "sql.js";
import fs from "fs";
import bcrypt from "bcryptjs";
import type { DbWrapper } from "./types";

let _db: Database | null = null;
let _dbPath: string | null = null;

function save(): void {
  if (_db && _dbPath) {
    const data = _db.export();
    fs.writeFileSync(_dbPath, Buffer.from(data));
  }
}

export async function initDb(dbPath: string): Promise<DbWrapper> {
  _dbPath = dbPath;
  const SQL = await initSqlJs();

  if (fs.existsSync(dbPath)) {
    _db = new SQL.Database(fs.readFileSync(dbPath));
  } else {
    _db = new SQL.Database();
  }

  _db.run(`CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`);

  _db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    heating_capacity_kw REAL NOT NULL,
    power TEXT,
    heating_area_min INTEGER NOT NULL,
    heating_area_max INTEGER NOT NULL,
    price_mnt INTEGER NOT NULL,
    description TEXT,
    image_url TEXT,
    status TEXT NOT NULL DEFAULT 'In Stock',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`);

  _db.run(`CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER,
    product_name TEXT NOT NULL,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    location TEXT,
    message TEXT,
    status TEXT NOT NULL DEFAULT 'New',
    created_at TEXT NOT NULL
  )`);

  // Seed admin
  const adminCount = _db.exec("SELECT COUNT(*) FROM admin_users")[0].values[0][0] as number;
  if (adminCount === 0) {
    const username = process.env.ADMIN_USERNAME || "admin";
    const password = process.env.ADMIN_PASSWORD || "admin123";
    _db.run("INSERT INTO admin_users (username, password_hash, created_at) VALUES (?, ?, ?)",
      [username, bcrypt.hashSync(password, 10), new Date().toISOString()]);
  }

  // Seed products
  const productCount = _db.exec("SELECT COUNT(*) FROM products")[0].values[0][0] as number;
  if (productCount === 0) {
    const now = new Date().toISOString();
    const seeds = [
      { name: "YAT 10KF/DFDE", kw: 22, power: "380V/50Hz", min: 60, max: 100, price: 34000000, desc: "Өндөр үр ашигтай агаарын дулааны насос. Өвлийн нөхцөлд тогтвортой ажиллагаа." },
      { name: "YAT 15KF/DFDE", kw: 30, power: "380V/50Hz", min: 80, max: 120, price: 41800000, desc: "Дулаан алдагдлыг бууруулж, эрчим хүчний хэрэглээг хэмнэнэ." },
      { name: "YAT 20KF/DFDE", kw: 38, power: "380V/50Hz", min: 120, max: 180, price: 48800000, desc: "Ашиглалтын зардлыг бууруулж, байгальд ээлтэй шийдэл." },
      { name: "YAT 36KF/DFDE", kw: 49.6, power: "380V/50Hz", min: 180, max: 260, price: 75800000, desc: "Өндөр хүчин чадалтай, том талбайн дулаан шийдэл." },
      { name: "YAT 45KF/DFDE", kw: 66, power: "380V/50Hz", min: 200, max: 300, price: 98800000, desc: "Хэмжээ том байр, үйлдвэрт тохиромжтой шийдэл." },
      { name: "YAT 70KF/DFDE", kw: 88, power: "380V/50Hz", min: 340, max: 400, price: 107800000, desc: "Хамгийн өндөр хүчин чадалтай, өргөн талбайн дулаан шийдэл." },
    ];
    seeds.forEach((s) => {
      _db!.run(
        "INSERT INTO products (name, heating_capacity_kw, power, heating_area_min, heating_area_max, price_mnt, description, image_url, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, '', 'In Stock', ?, ?)",
        [s.name, s.kw, s.power, s.min, s.max, s.price, s.desc, now, now]
      );
    });
  }

  save();
  return makeWrapper();
}

function makeWrapper(): DbWrapper {
  return {
    all(sql: string, params: unknown[] = []): Record<string, unknown>[] {
      const stmt = _db!.prepare(sql);
      if (params.length) stmt.bind(params as unknown[]);
      const rows: Record<string, unknown>[] = [];
      const cols = stmt.getColumnNames();
      while (stmt.step()) {
        const vals = stmt.get();
        const row: Record<string, unknown> = {};
        cols.forEach((c: string, i: number) => (row[c] = vals[i]));
        rows.push(row);
      }
      stmt.free();
      return rows;
    },
    get(sql: string, params: unknown[] = []): Record<string, unknown> | null {
      return this.all(sql, params)[0] || null;
    },
    run(sql: string, params: unknown[] = []): { lastId: number } {
      _db!.run(sql, params as unknown[]);
      save();
      const lastId = _db!.exec("SELECT last_insert_rowid()")[0].values[0][0] as number;
      return { lastId };
    },
  };
}
