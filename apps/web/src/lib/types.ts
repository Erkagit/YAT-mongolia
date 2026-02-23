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

export interface InquiryFormData {
  productId: number | null;
  productName: string;
  name: string;
  phone: string;
  location: string;
  message: string;
}

export interface ProductFormData {
  name: string;
  heating_capacity_kw: string | number;
  power: string;
  heating_area_min: string | number;
  heating_area_max: string | number;
  price_mnt: string | number;
  description: string;
  image_url: string;
  status: string;
}
