"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [region, setRegion] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    const savedRegion = localStorage.getItem("sense_region");
    if (savedRegion) setRegion(savedRegion);
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const selectRegion = (r: string) => {
    setRegion(r);
    localStorage.setItem("sense_region", r);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/80 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Left: Collections */}
        <div className="hidden md:flex items-center space-x-12">
          <Link href="/collections" className="text-[10px] uppercase tracking-[0.3em] font-bold luxury-underline transition-opacity hover:opacity-70">
            Collections
          </Link>
          <Link href="/collections/laddu-gopal" className="text-[10px] uppercase tracking-[0.3em] font-bold luxury-underline transition-opacity hover:opacity-70">
            Laddu Gopal
          </Link>
          <Link href="/collections/radha-krishna" className="text-[10px] uppercase tracking-[0.3em] font-bold luxury-underline transition-opacity hover:opacity-70">
            Radha Krishna
          </Link>
        </div>

        {/* Center: Logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <Link href="/" className="text-3xl md:text-4xl font-serif tracking-tighter font-bold">
            SENSE.
          </Link>
        </div>

        {/* Right: Icons */}
        <div className="flex items-center space-x-6">
          <button className="hidden md:block hover:opacity-50 transition-opacity">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button className="hidden md:block hover:opacity-50 transition-opacity">
            <User size={20} strokeWidth={1.5} />
          </button>
          <Link href="/cart" className="hover:opacity-50 transition-opacity relative">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 bg-black text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
              0
            </span>
          </Link>
          <button
            className="md:hidden hover:opacity-50 transition-opacity"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Region Selector Modal */}
      <AnimatePresence>
        {!region && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white max-w-2xl w-full p-12 text-center"
            >
              <h2 className="text-4xl font-serif mb-4">Welcome to SENSE.</h2>
              <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-12 font-bold">Please select your region for a tailored experience</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <button
                  onClick={() => selectRegion("IN")}
                  className="group flex flex-col items-center space-y-4 p-8 border border-gray-100 hover:border-black transition-all"
                >
                  <div className="text-4xl">🇮🇳</div>
                  <span className="text-sm font-bold uppercase tracking-widest group-hover:opacity-70">India</span>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest">UPI, Razorpay, SENSE RUSH</p>
                </button>
                <button
                  onClick={() => selectRegion("INTL")}
                  className="group flex flex-col items-center space-y-4 p-8 border border-gray-100 hover:border-black transition-all"
                >
                  <div className="text-4xl">🌎</div>
                  <span className="text-sm font-bold uppercase tracking-widest group-hover:opacity-70">Global</span>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest">Stripe, PayPal, Global Cards</p>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-white z-[60] flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMenuOpen(false)}>
                <X size={32} strokeWidth={1} />
              </button>
            </div>
            <div className="mt-12 space-y-8">
              <Link
                href="/collections"
                className="block text-3xl font-serif"
                onClick={() => setIsMenuOpen(false)}
              >
                All Collections
              </Link>
              <Link
                href="/collections/laddu-gopal"
                className="block text-3xl font-serif"
                onClick={() => setIsMenuOpen(false)}
              >
                Laddu Gopal
              </Link>
              <Link
                href="/collections/radha-krishna"
                className="block text-3xl font-serif"
                onClick={() => setIsMenuOpen(false)}
              >
                Radha Krishna
              </Link>
              <Link
                href="/collections/perfumes"
                className="block text-3xl font-serif"
                onClick={() => setIsMenuOpen(false)}
              >
                Divine Perfumes
              </Link>
            </div>
            <div className="mt-auto pt-8 border-t border-gray-100 flex flex-col space-y-4">
              <Link href="/account" className="text-sm uppercase tracking-widest">
                Account
              </Link>
              <Link href="/search" className="text-sm uppercase tracking-widest">
                Search
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
