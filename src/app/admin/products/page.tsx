"use client";

import React from "react";
import Image from "next/image";
import { Plus, Search, MoreVertical, Edit, Trash2 } from "lucide-react";

export default function AdminProducts() {
  const products = [
    { id: 1, name: "Premium Laddu Gopal Silver Dress", category: "Laddu Gopal", price: "$120.00", stock: 12, image: "/images/p1.png" },
    { id: 2, name: "Royal Jagannath Silk Ensemble", category: "Jagannath", price: "$240.00", stock: 8, image: "/images/p2.png" },
    { id: 3, name: "Radha Essence Perfume", category: "Perfumes", price: "$85.00", stock: 45, image: "/images/p3.png" },
    { id: 4, name: "Temple Prayer Bell", category: "Accessories", price: "$60.00", stock: 0, image: "/images/p4.png" },
  ];

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-serif mb-2">Inventory</h1>
          <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Manage your product catalog</p>
        </div>
        <button className="btn-premium flex items-center space-x-2">
          <Plus size={16} />
          <span>Add New Product</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((prod) => (
          <div key={prod.id} className="bg-white border border-gray-100 group">
            <div className="relative aspect-[3/4] bg-gray-50 overflow-hidden">
              <Image 
                src={prod.image} 
                alt={prod.name} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 bg-white text-black hover:bg-black hover:text-white border border-gray-100 transition-colors shadow-lg">
                  <Edit size={14} />
                </button>
                <button className="p-2 bg-white text-red-600 hover:bg-red-600 hover:text-white border border-gray-100 transition-colors shadow-lg">
                  <Trash2 size={14} />
                </button>
              </div>
              {prod.stock === 0 && (
                 <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold bg-black text-white px-4 py-2">Out of Stock</span>
                 </div>
              )}
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest mb-1 leading-snug">{prod.name}</h3>
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest">{prod.category}</span>
                </div>
                <button className="p-1 hover:bg-gray-50 rounded-full">
                  <MoreVertical size={16} />
                </button>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                <span className="text-sm font-bold">{prod.price}</span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">{prod.stock} in stock</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
