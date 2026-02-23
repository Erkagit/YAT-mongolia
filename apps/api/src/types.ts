import { Request } from "express";

export interface AdminUser {
  id: number;
  username: string;
  password_hash: string;
  created_at: string;
}

export interface Product {
  id: number;
  name: string;
  heating_capacity_kw: number;
  power: string;
  heating_area_min: number;
  heating_area_max: number;
  price_mnt: number;
  description: string;
  image_url: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Inquiry {
  id: number;
  product_id: number | null;
  product_name: string;
  name: string;
  phone: string;
  location: string;
  message: string;
  status: string;
  created_at: string;
}

export interface DbWrapper {
  all(sql: string, params?: unknown[]): Record<string, unknown>[];
  get(sql: string, params?: unknown[]): Record<string, unknown> | null;
  run(sql: string, params?: unknown[]): { lastId: number };
}

declare module "express-session" {
  interface SessionData {
    adminId?: number;
  }
}

export interface AppRequest extends Request {
  db: DbWrapper;
}
