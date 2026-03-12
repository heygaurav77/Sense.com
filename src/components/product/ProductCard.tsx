"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  image: string;
  hoverImage: string;
  category: string;
}

const ProductCard = ({ id, name, price, image, hoverImage, category }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-brand-gray">
        {/* Main Image */}
        <Image
          src={image}
          alt={name}
          fill
          className={`object-cover transition-opacity duration-700 ${isHovered ? "opacity-0" : "opacity-100"}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        {/* Hover Image */}
        <Image
          src={hoverImage || image}
          alt={`${name} hover`}
          fill
          className={`object-cover transition-opacity duration-700 ${isHovered ? "opacity-100" : "opacity-0"}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />

        {/* Quick View Button */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%]"
        >
          <button className="w-full bg-white/90 backdrop-blur-sm text-black py-3 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-black hover:text-white transition-all duration-300">
            Quick View
          </button>
        </motion.div>
      </div>

      <div className="mt-6 flex flex-col items-center">
        <Link href={`/products/${id}`} className="mt-1 text-xs uppercase tracking-[0.15em] font-medium hover:opacity-50 transition-opacity">
          {name}
        </Link>
        <span className="mt-2 text-[11px] text-gray-400 tracking-widest">{category}</span>
        <p className="mt-3 text-sm font-semibold tracking-wide">{price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
