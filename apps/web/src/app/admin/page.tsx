"use client";

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
  adminMe,
  adminLogin,
  adminLogout,
  adminGetProducts,
  adminCreateProduct,
  adminUpdateProduct,
  adminDeleteProduct,
  adminGetInquiries,
  adminUpdateInquiry,
} from "@/lib/api";
import { formatPrice } from "@/components/ProductCard";
import type { Product, Inquiry, ProductFormData } from "@/lib/types";

const EMPTY_PRODUCT: ProductFormData = {
  name: "",
  heating_capacity_kw: "",
  power: "380V/50Hz",
  heating_area_min: "",
  heating_area_max: "",
  price_mnt: "",
  description: "",
  image_url: "",
  status: "In Stock",
};

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loginError, setLoginError] = useState("");

  // Login form
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Tab
  const [tab, setTab] = useState<"products" | "inquiries">("products");

  // Products
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState<ProductFormData>({ ...EMPTY_PRODUCT });
  const [editingId, setEditingId] = useState<number | null>(null);

  // Inquiries
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  useEffect(() => {
    adminMe().then((d) => {
      setAuthed(d.authenticated);
      setLoading(false);
      if (d.authenticated) {
        loadProducts();
        loadInquiries();
      }
    });
  }, []);

  const loadProducts = () => adminGetProducts().then(setProducts).catch(() => {});
  const loadInquiries = () => adminGetInquiries().then(setInquiries).catch(() => {});

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      await adminLogin(username, password);
      setAuthed(true);
      loadProducts();
      loadInquiries();
    } catch {
      setLoginError("Нэр эсвэл нууц үг буруу байна");
    }
  };

  const handleLogout = async () => {
    await adminLogout();
    setAuthed(false);
  };

  const handleFormChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleProductSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await adminUpdateProduct(editingId, form);
    } else {
      await adminCreateProduct(form);
    }
    setForm({ ...EMPTY_PRODUCT });
    setEditingId(null);
    loadProducts();
  };

  const handleEdit = (p: Product) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      heating_capacity_kw: p.heating_capacity_kw,
      power: p.power || "",
      heating_area_min: p.heating_area_min,
      heating_area_max: p.heating_area_max,
      price_mnt: p.price_mnt,
      description: p.description || "",
      image_url: p.image_url || "",
      status: p.status,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this product?")) return;
    await adminDeleteProduct(id);
    loadProducts();
  };

  const handleInquiryStatus = async (id: number, status: string) => {
    await adminUpdateInquiry(id, status);
    loadInquiries();
  };

  if (loading) {
    return (
      <div className="login-container">
        <p style={{ color: "var(--muted)" }}>Loading...</p>
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h1>YAT Admin</h1>
          <p className="muted">Default: admin / admin123</p>
          {loginError && <p className="error-msg">{loginError}</p>}
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button className="btn" type="submit">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <div className="admin-header">
        <h1>YAT Mongolia Admin</h1>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <a href="/" className="btn btn-outline btn-sm">
            ← Public Site
          </a>
          <button className="btn btn-sm btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="admin-tabs">
        <button
          className={`admin-tab${tab === "products" ? " active" : ""}`}
          onClick={() => setTab("products")}
        >
          Products ({products.length})
        </button>
        <button
          className={`admin-tab${tab === "inquiries" ? " active" : ""}`}
          onClick={() => setTab("inquiries")}
        >
          Inquiries ({inquiries.length})
        </button>
      </div>

      {tab === "products" && (
        <>
          <div className="admin-card">
            <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>
            <form className="form-grid" onSubmit={handleProductSubmit}>
              <input
                name="name"
                placeholder="Product Name"
                value={form.name}
                onChange={handleFormChange}
                required
              />
              <div className="form-row">
                <input
                  name="heating_capacity_kw"
                  type="number"
                  step="0.1"
                  placeholder="Heating Capacity (kW)"
                  value={form.heating_capacity_kw}
                  onChange={handleFormChange}
                  required
                />
                <input
                  name="power"
                  placeholder="Voltage (e.g. 380V/50Hz)"
                  value={form.power}
                  onChange={handleFormChange}
                />
              </div>
              <div className="form-row">
                <input
                  name="heating_area_min"
                  type="number"
                  placeholder="Area Min (m²)"
                  value={form.heating_area_min}
                  onChange={handleFormChange}
                  required
                />
                <input
                  name="heating_area_max"
                  type="number"
                  placeholder="Area Max (m²)"
                  value={form.heating_area_max}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <input
                name="price_mnt"
                type="number"
                placeholder="Price (MNT)"
                value={form.price_mnt}
                onChange={handleFormChange}
                required
              />
              <textarea
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleFormChange}
              />
              <input
                name="image_url"
                placeholder="Image URL"
                value={form.image_url}
                onChange={handleFormChange}
              />
              <select
                name="status"
                value={form.status}
                onChange={handleFormChange}
              >
                <option value="In Stock">In Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
              <div className="form-actions">
                <button className="btn" type="submit">
                  {editingId ? "Update" : "Create"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setEditingId(null);
                      setForm({ ...EMPTY_PRODUCT });
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="admin-card">
            <h2>All Products</h2>
            <div style={{ overflowX: "auto" }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Area</th>
                    <th>kW</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td>
                        {p.heating_area_min}–{p.heating_area_max}m²
                      </td>
                      <td>{p.heating_capacity_kw}</td>
                      <td>{formatPrice(p.price_mnt)}</td>
                      <td>
                        <span
                          className={`badge ${
                            p.status === "In Stock"
                              ? "badge-stock"
                              : "badge-out"
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="btn btn-sm btn-outline"
                            onClick={() => handleEdit(p)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(p.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {tab === "inquiries" && (
        <div className="admin-card">
          <h2>Inquiry List</h2>
          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Product</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Location</th>
                  <th>Message</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((i) => (
                  <tr key={i.id}>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {new Date(i.created_at).toLocaleString()}
                    </td>
                    <td>{i.product_name}</td>
                    <td>{i.name}</td>
                    <td>{i.phone}</td>
                    <td>{i.location || "–"}</td>
                    <td>{i.message || "–"}</td>
                    <td>
                      <select
                        value={i.status}
                        onChange={(e) =>
                          handleInquiryStatus(i.id, e.target.value)
                        }
                        style={{
                          background: "var(--bg)",
                          color: "var(--text)",
                          border: "1px solid rgba(148,163,184,0.2)",
                          borderRadius: 8,
                          padding: "6px 10px",
                          fontSize: 13,
                        }}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>
                  </tr>
                ))}
                {inquiries.length === 0 && (
                  <tr>
                    <td colSpan={7} style={{ color: "var(--muted)", textAlign: "center" }}>
                      No inquiries yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
