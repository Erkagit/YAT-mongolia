import type { Product, InquiryFormData, ProductFormData, Inquiry } from "./types";

export async function fetchProducts(status?: string): Promise<Product[]> {
  const url = status ? `/api/products?status=${status}` : `/api/products`;
  const res = await fetch(url, { cache: "no-store" });
  return res.json();
}

export async function fetchProduct(id: number): Promise<Product> {
  const res = await fetch(`/api/products/${id}`, { cache: "no-store" });
  return res.json();
}

export async function submitInquiry(data: InquiryFormData): Promise<{ ok: boolean }> {
  const res = await fetch(`/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

// ---- Admin ----
export async function adminLogin(username: string, password: string): Promise<{ ok: boolean }> {
  const res = await fetch(`/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
    credentials: "include",
  });
  if (!res.ok) throw new Error("Invalid credentials");
  return res.json();
}

export async function adminLogout(): Promise<void> {
  await fetch(`/api/admin/logout`, { method: "POST", credentials: "include" });
}

export async function adminMe(): Promise<{ authenticated: boolean }> {
  const res = await fetch(`/api/admin/me`, { credentials: "include" });
  return res.json();
}

export async function adminGetProducts(): Promise<Product[]> {
  const res = await fetch(`/api/admin/products`, { credentials: "include" });
  if (!res.ok) throw new Error("Unauthorized");
  return res.json();
}

export async function adminCreateProduct(data: ProductFormData): Promise<{ ok: boolean; id: number }> {
  const res = await fetch(`/api/admin/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include",
  });
  return res.json();
}

export async function adminUpdateProduct(id: number, data: ProductFormData): Promise<{ ok: boolean }> {
  const res = await fetch(`/api/admin/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include",
  });
  return res.json();
}

export async function adminDeleteProduct(id: number): Promise<{ ok: boolean }> {
  const res = await fetch(`/api/admin/products/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  return res.json();
}

export async function adminGetInquiries(): Promise<Inquiry[]> {
  const res = await fetch(`/api/admin/inquiries`, { credentials: "include" });
  if (!res.ok) throw new Error("Unauthorized");
  return res.json();
}

export async function adminUpdateInquiry(id: number, status: string): Promise<{ ok: boolean }> {
  const res = await fetch(`/api/admin/inquiries/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
    credentials: "include",
  });
  return res.json();
}
