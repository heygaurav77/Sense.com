"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/product/ProductCard";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const featuredProducts = [
    {
      id: "1",
      name: "Divine Laddu Gopal Dress",
      price: "$120.00",
      image: "/images/p1.png",
      hoverImage: "/images/p1.png",
      category: "Laddu Gopal"
    },
    {
      id: "2",
      name: "Jagannath Royal Outfit",
      price: "$240.00",
      image: "/images/p2.png",
      hoverImage: "/images/p2.png",
      category: "Jagannath"
    },
    {
      id: "3",
      name: "Radha Essence Perfume",
      price: "$85.00",
      image: "/images/p3.png",
      hoverImage: "/images/p3.png",
      category: "Divine Perfumes"
    },
    {
      id: "4",
      name: "Temple Prayer Bell",
      price: "$60.00",
      image: "/images/p4.png",
      hoverImage: "/images/p4.png",
      category: "Accessories"
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Split Hero Section */}
      <section className="relative h-screen min-h-[700px] w-full flex flex-col md:flex-row overflow-hidden pt-[80px]">
        {/* Left Side: Radha Collection */}
        <div className="relative w-full h-1/2 md:h-full md:w-1/2 group">
          <Image
            src="/images/radha_hero.png"
            alt="Radha Collection"
            fill
            className="object-cover transition-transform duration-[3s] group-hover:scale-110"
            priority
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-700" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-[10px] uppercase tracking-[0.4em] mb-4 font-bold"
            >
              Divine Elegance
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-5xl md:text-7xl font-serif mb-8 text-center"
            >
              Radha <br /> Collection
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
            >
              <Link href="/products?collection=radha" className="btn-premium">
                Discover
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Krishna Collection */}
        <div className="relative w-full h-1/2 md:h-full md:w-1/2 group border-t md:border-t-0 md:border-l border-white/20">
          <Image
            src="/images/krishna_hero.png"
            alt="Krishna Collection"
            fill
            className="object-cover transition-transform duration-[3s] group-hover:scale-110"
            priority
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-700" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-[10px] uppercase tracking-[0.4em] mb-4 font-bold"
            >
              Soulful Splendor
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-5xl md:text-7xl font-serif mb-8 text-center"
            >
              Krishna <br /> Essence
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.0 }}
            >
              <Link href="/products?collection=krishna" className="btn-premium">
                Explore
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Collection Heading */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1800px] mx-auto overflow-hidden">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 space-y-6 md:space-y-0">
          <div className="max-w-2xl">
            <h3 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">Divine Garments for the Blessed.</h3>
            <p className="text-gray-500 text-sm md:text-base leading-relaxed tracking-wide">
              Meticulously crafted with the finest silk and cotton, our collections are designed to honor the divine presence in your home and temple.
            </p>
          </div>
          <Link href="/products" className="flex items-center space-x-4 text-xs uppercase tracking-[0.2em] font-bold group">
            <span>View All Collections</span>
            <div className="w-10 h-10 border border-black rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300">
              <ArrowRight size={16} />
            </div>
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {featuredProducts.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
            >
              <ProductCard {...p} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Editorial Section */}
      <section className="relative w-full h-[600px] md:h-[800px] bg-brand-dark-gray flex items-center justify-center overflow-hidden">
        <Image
          src="/images/laddu_gopal_dress_product.png"
          alt="Editorial"
          fill
          className="object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
        />
        <div className="relative z-10 text-center px-6">
          <span className="text-white/60 text-[10px] uppercase tracking-[0.5em] mb-6 block font-bold">New Arrival</span>
          <h2 className="text-white text-5xl md:text-8xl font-serif mb-12 italic">The Holi 2026 Collection</h2>
          <Link href="/products" className="btn-premium !bg-white !text-black border-white hover:!bg-transparent hover:!text-white">
            Shop the Collection
          </Link>
        </div>
      </section>

      {/* Instagram Style Gallery */}
      <section className="py-24 md:py-32 bg-white">
        <div className="text-center mb-16">
          <h3 className="text-2xl font-serif mb-2 italic">Follow the Journey</h3>
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">@SENSE.DIVINE</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 px-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="aspect-square relative overflow-hidden group">
              <Image
                src={`/images/p${(i % 4) + 1}.png`}
                alt="IG"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-110"
              />
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
