"use client";

import React, { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { ChevronRight, Minus, Plus, Share2, Heart } from "lucide-react";

export default function ProductDetailPage() {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("L");

  const product = {
    name: "Royal Jagannath Silk Ensemble",
    price: "$240.00",
    category: "Jagannath Collection",
    description: "A masterpiece of divine artistry, this ensemble is crafted from pure hand-woven silk. Featuring intricate zari work and traditional motifs, it is designed to bring regal splendor to your deity's presence.",
    images: ["/images/p2.png", "/images/p1.png", "/images/p4.png"],
    details: [
      "100% Pure Mulberry Silk",
      "Hand-embroidered Zari borders",
      "Includes crown and matching accessories",
      "Dry clean only"
    ]
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-[120px] pb-24 px-6 md:px-12 max-w-[1800px] mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-gray-400 mb-12">
          <a href="/" className="hover:text-black transition-colors">Home</a>
          <ChevronRight size={10} />
          <a href="/products" className="hover:text-black transition-colors">Collections</a>
          <ChevronRight size={10} />
          <span className="text-black font-bold">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 gap-4">
              {product.images.map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative aspect-[3/4] bg-brand-gray overflow-hidden"
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-1000"
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="lg:col-span-5 lg:sticky lg:top-[120px] h-fit">
            <div className="space-y-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 mb-2 block">{product.category}</span>
                <h1 className="text-4xl md:text-5xl font-serif mb-4 leading-tight">{product.name}</h1>
                <p className="text-2xl font-light tracking-tight">{product.price}</p>
              </div>

              <div className="py-8 border-y border-gray-100">
                <p className="text-sm leading-relaxed text-gray-600 mb-8">{product.description}</p>
                
                <div className="space-y-6">
                  {/* Size Selection */}
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] uppercase tracking-widest font-bold">Size</span>
                      <button className="text-[10px] uppercase tracking-widest font-bold underline">Size Guide</button>
                    </div>
                    <div className="flex space-x-3">
                      {["S", "M", "L", "XL"].map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`w-12 h-12 border flex items-center justify-center text-xs transition-all duration-300 ${
                            selectedSize === size ? "bg-black text-white border-black" : "border-gray-200 hover:border-black"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold mb-4 block">Quantity</span>
                    <div className="inline-flex items-center border border-gray-200">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-3 hover:bg-gray-50 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-12 text-center text-sm">{quantity}</span>
                      <button 
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-3 hover:bg-gray-50 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <button className="w-full btn-premium py-5 text-sm">Add to Cart</button>
                <button className="w-full btn-premium-outline py-5 text-sm">Buy it Now</button>
              </div>

              <div className="flex items-center justify-between pt-8 border-t border-gray-100">
                <button className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold hover:opacity-50 transition-opacity">
                  <Heart size={16} strokeWidth={1.5} />
                  <span>Add to Wishlist</span>
                </button>
                <button className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold hover:opacity-50 transition-opacity">
                  <Share2 size={16} strokeWidth={1.5} />
                  <span>Share Product</span>
                </button>
              </div>

              {/* Accordion Style Details */}
              <div className="pt-8 space-y-6">
                <details className="group border-b border-gray-100 pb-4" open>
                  <summary className="flex justify-between items-center cursor-pointer list-none">
                    <span className="text-[10px] uppercase tracking-widest font-bold">Product Details</span>
                    <Plus size={14} className="group-open:rotate-45 transition-transform" />
                  </summary>
                  <ul className="mt-4 space-y-2">
                    {product.details.map((detail, idx) => (
                      <li key={idx} className="text-sm text-gray-500 flex items-center space-x-2">
                        <span className="w-1 h-1 bg-gray-300 rounded-full" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </details>
                <details className="group border-b border-gray-100 pb-4">
                  <summary className="flex justify-between items-center cursor-pointer list-none">
                    <span className="text-[10px] uppercase tracking-widest font-bold">Shipping & Returns</span>
                    <Plus size={14} className="group-open:rotate-45 transition-transform" />
                  </summary>
                  <div className="mt-4 text-sm text-gray-500 leading-relaxed">
                    Complimentary worldwide shipping on orders over $500. Standard returns within 14 days of receipt.
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
