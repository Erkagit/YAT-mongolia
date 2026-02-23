"use client";

import { useEffect, useState } from "react";
import { fetchProducts } from "@/lib/api";
import type { Product } from "@/lib/types";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import ProductGrid from "@/components/ProductGrid";
import InstallationShowcase from "@/components/InstallationShowcase";
import InquiryModal from "@/components/InquiryModal";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingCall from "@/components/FloatingCall";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  const handleOrder = (product: Product | null) => {
    setModalProduct(product || null);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-brand-bg">
      <Header />
      <main>
        <Hero onOrderClick={() => handleOrder(null)} />
        <ProductGrid products={products} onOrder={handleOrder} />
        <Benefits />
        <InstallationShowcase />
        <Contact />
      </main>
      <Footer />
      <FloatingCall />
      {showModal && (
        <InquiryModal
          product={modalProduct}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
