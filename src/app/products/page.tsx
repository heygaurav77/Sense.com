"use client";

import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/product/ProductCard";
import { motion } from "framer-motion";

export default function ProductsPage() {
  const products = [
    { id: "1", name: "Premium Laddu Gopal Silver Dress", price: "$120.00", image: "/images/p1.png", hoverImage: "/images/p1.png", category: "Laddu Gopal Dresses" },
    { id: "2", name: "Royal Jagannath Silk Ensemble", price: "$240.00", image: "/images/p2.png", hoverImage: "/images/p2.png", category: "Jagannath Collection" },
    { id: "3", name: "Radha Krishna Holi Ghagra", price: "$350.00", image: "/images/radha_hero.png", hoverImage: "/images/radha_hero.png", category: "Radha Krishna Dresses" },
    { id: "4", name: "Divine Essence Perfume - Vrindavan", price: "$85.00", image: "/images/p3.png", hoverImage: "/images/p3.png", category: "Divine Perfumes" },
    { id: "5", name: "Ornamental Temple Accessory", price: "$45.00", image: "/images/p4.png", hoverImage: "/images/p4.png", category: "Temple Accessories" },
    { id: "6", name: "Kanha Moonlight Tunic", price: "$180.00", image: "/images/krishna_hero.png", hoverImage: "/images/krishna_hero.png", category: "Radha Krishna Dresses" },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-[140px] pb-24 px-6 md:px-12 max-w-[1800px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0 border-b border-gray-100 pb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif mb-2">The Collections</h1>
            <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Discover Divine Artistry</p>
          </div>
          <div className="flex space-x-8 text-[10px] uppercase tracking-widest font-bold">
            <button className="hover:opacity-50 transition-opacity">Filters</button>
            <button className="hover:opacity-50 transition-opacity">Sort By</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
          {products.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <ProductCard {...p} />
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
