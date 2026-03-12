"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ShieldCheck, Lock, CreditCard, Zap, Smartphone, CheckCircle2 } from "lucide-react";

export default function CheckoutPage() {
  const [paymentStep, setPaymentStep] = useState("info");
  const [loading, setLoading] = useState(false);
  const [region, setRegion] = useState("INTL");
  const [isRush, setIsRush] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");

  useEffect(() => {
    const savedRegion = localStorage.getItem("sense_region");
    if (savedRegion) setRegion(savedRegion);
  }, []);

  const handlePayment = async () => {
    setLoading(true);
    try {
      console.log(`[SENSE] Initiating Checkout for region: ${region}`);
      if (isRush) console.log("[SENSE] RUSH Delivery enabled - syncing with logistics partner...");
      
      // Call to Rust Checkout Service
      // const response = await fetch("http://localhost:8080/api/v1/checkout/create-order", {
      //   method: "POST",
      //   body: JSON.stringify({ region, isRush, paymentMethod, items: cartItems })
      // });
      
      await new Promise(r => setTimeout(r, 2000));
      
      setLoading(false);
      alert(`Success! Order placed via ${paymentMethod.toUpperCase()}. ${isRush ? "Expect SENSE RUSH delivery today!" : "Standard shipping initiated."}`);
    } catch (err) {
      setLoading(false);
      console.error("Payment Error:", err);
    }
  };

  const cartItems = [
    { name: "Royal Jagannath Silk Ensemble", price: 240, qty: 1, image: "/images/p2.png" },
    { name: "Divine Essence Perfume", price: 85, qty: 1, image: "/images/p3.png" }
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingFee = isRush ? 50 : 25;
  const total = subtotal + shippingFee;

  return (
    <main className="min-h-screen bg-[#fafafa]">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        
        <div className="bg-white p-6 md:p-12 lg:p-24 border-r border-gray-100">
          <div className="max-w-xl ml-auto w-full">
            <Link href="/" className="text-3xl font-serif font-bold tracking-tighter mb-12 block">SENSE.</Link>

            <nav className="flex items-center space-x-3 text-[10px] uppercase tracking-widest font-bold mb-12">
              <span className={paymentStep === "info" ? "text-black" : "text-gray-300"}>Info</span>
              <ChevronRight size={12} className="text-gray-300" />
              <span className={paymentStep === "shipping" ? "text-black" : "text-gray-300"}>Shipping</span>
              <ChevronRight size={12} className="text-gray-300" />
              <span className={paymentStep === "payment" ? "text-black" : "text-gray-300"}>Payment</span>
            </nav>

            <AnimatePresence mode="wait">
              {paymentStep === "info" && (
                <motion.div key="info" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-xl font-serif">Contact Details</h2>
                    <input type="email" placeholder="Email Address" className="w-full border p-4 outline-none focus:border-black" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-xl font-serif">Shipping Address ({region})</h2>
                    <div className="grid grid-cols-2 gap-4">
                      <input placeholder="First Name" className="border p-4 outline-none focus:border-black" />
                      <input placeholder="Last Name" className="border p-4 outline-none focus:border-black" />
                      <input placeholder="Address" className="col-span-2 border p-4 outline-none focus:border-black" />
                      <input placeholder="Apt / Suite (Optional)" className="col-span-2 border p-4 outline-none focus:border-black" />
                      <input placeholder="City" className="border p-4 outline-none focus:border-black" />
                      <input placeholder="PIN / Postal Code" className="border p-4 outline-none focus:border-black" />
                    </div>
                  </div>
                  <button onClick={() => setPaymentStep("shipping")} className="w-full btn-luxury">Continue to Shipping</button>
                </motion.div>
              )}

              {paymentStep === "shipping" && (
                <motion.div key="shipping" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-xl font-serif">Delivery Method</h2>
                    
                    <div className="space-y-4">
                      <div className="border border-gray-100 p-4 flex justify-between items-center bg-gray-50/50">
                        <div className="flex items-center space-x-4">
                          <CheckCircle2 size={16} className="text-black" />
                          <span className="text-xs font-bold uppercase tracking-widest">Standard International</span>
                        </div>
                        <span className="text-sm font-bold">$25.00</span>
                      </div>

                      {region === "IN" && (
                        <div 
                          onClick={() => setIsRush(!isRush)}
                          className={`border p-6 flex justify-between items-center cursor-pointer transition-all ${isRush ? 'border-black bg-black text-white shadow-xl' : 'border-gray-100 hover:border-black bg-white'}`}
                        >
                          <div className="flex items-center space-x-6">
                            <Zap size={24} className={isRush ? "text-yellow-400 fill-yellow-400" : "text-black"} />
                            <div>
                               <span className="text-xs font-bold uppercase tracking-[0.3em] block mb-1">SENSE RUSH</span>
                               <span className={`text-[10px] uppercase tracking-widest ${isRush ? 'text-gray-300' : 'text-gray-400'}`}>Local Same-Day Delivery</span>
                            </div>
                          </div>
                          <span className="text-sm font-bold">$50.00</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <button onClick={() => setPaymentStep("info")} className="flex-1 px-8 py-4 border border-black uppercase text-[10px] tracking-widest font-bold">Back</button>
                    <button onClick={() => setPaymentStep("payment")} className="flex-1 btn-luxury">Continue to Payment</button>
                  </div>
                </motion.div>
              )}

              {paymentStep === "payment" && (
                <motion.div key="payment" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                  <div className="bg-gray-50 p-6 flex items-start space-x-4">
                    <ShieldCheck className="text-black mt-1" size={24} />
                    <p className="text-[10px] uppercase tracking-widest text-gray-500 leading-relaxed font-medium">
                      Encrypted transaction via Rust-Auth protocol. Your privacy is our priority.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h2 className="text-xl font-serif">Payment Method</h2>
                    
                    {region === "IN" ? (
                      <>
                        <div onClick={() => setPaymentMethod("razorpay")} className={`border p-4 flex items-center justify-between cursor-pointer ${paymentMethod === "razorpay" ? "border-black bg-gray-50" : "border-gray-100"}`}>
                           <div className="flex items-center space-x-4">
                              <Smartphone size={18} />
                              <span className="text-[10px] uppercase tracking-widest font-bold">UPI / Cards (Razorpay)</span>
                           </div>
                           <div className={`w-3 h-3 rounded-full border border-black ${paymentMethod === "razorpay" ? "bg-black" : ""}`} />
                        </div>
                        <div onClick={() => setPaymentMethod("cod")} className={`border p-4 flex items-center justify-between cursor-pointer ${paymentMethod === "cod" ? "border-black bg-gray-50" : "border-gray-100"}`}>
                           <div className="flex items-center space-x-4">
                              <span className="text-[10px] uppercase tracking-widest font-bold">Cash on Delivery</span>
                           </div>
                           <div className={`w-3 h-3 rounded-full border border-black ${paymentMethod === "cod" ? "bg-black" : ""}`} />
                        </div>
                      </>
                    ) : (
                      <>
                        <div onClick={() => setPaymentMethod("card")} className={`border p-4 flex items-center justify-between cursor-pointer ${paymentMethod === "card" ? "border-black bg-gray-50" : "border-gray-100"}`}>
                           <div className="flex items-center space-x-4">
                              <CreditCard size={18} />
                              <span className="text-[10px] uppercase tracking-widest font-bold">Credit / Debit Card</span>
                           </div>
                           <div className={`w-3 h-3 rounded-full border border-black ${paymentMethod === "card" ? "bg-black" : ""}`} />
                        </div>
                        <div onClick={() => setPaymentMethod("solana")} className={`border p-4 flex items-center justify-between cursor-pointer ${paymentMethod === "solana" ? "border-black bg-gray-200" : "border-gray-100 text-gray-400 opacity-50"}`}>
                           <div className="flex items-center space-x-4">
                              <Zap size={18} />
                              <span className="text-[10px] uppercase tracking-widest font-bold">Solana Pay (Alpha)</span>
                           </div>
                           <div className={`w-3 h-3 rounded-full border border-gray-300 ${paymentMethod === "solana" ? "bg-black" : ""}`} />
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex space-x-4">
                    <button onClick={() => setPaymentStep("shipping")} className="flex-1 px-8 py-4 border border-black uppercase text-[10px] tracking-widest font-bold">Back</button>
                    <button onClick={handlePayment} disabled={loading} className="flex-1 btn-luxury flex items-center justify-center">
                      {loading ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><Lock size={16} /></motion.div> : "Place Order"}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="p-6 md:p-12 lg:p-24 max-w-xl mr-auto w-full">
          <h2 className="text-xl font-serif mb-12 border-b border-gray-100 pb-4">Order Summary</h2>
          <div className="space-y-6 mb-12">
            {cartItems.map((item, idx) => (
              <div key={idx} className="flex space-x-6 items-center">
                <div className="relative w-16 h-20 bg-gray-50 border border-gray-100 flex-shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                  <span className="absolute -top-2 -right-2 bg-black text-white text-[8px] w-5 h-5 rounded-full flex items-center justify-center font-bold">{item.qty}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest mb-1">{item.name}</h3>
                  <span className="text-[9px] text-gray-400 uppercase tracking-widest">Divine Collection</span>
                </div>
                <span className="text-xs font-bold">${item.price.toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-4 pt-8 border-t border-gray-100">
            <div className="flex justify-between text-xs tracking-widest text-gray-500 uppercase font-bold">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs tracking-widest text-gray-500 uppercase font-bold">
              <span>Shipping {isRush && "(SENSE RUSH)"}</span>
              <span>${shippingFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-6 border-t border-gray-100">
              <span className="text-lg font-serif italic text-gray-500">Total</span>
              <span className="text-3xl font-serif">USD ${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
