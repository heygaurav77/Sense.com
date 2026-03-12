"use client";

import React from "react";
import { Truck, Globe, Package, Clock } from "lucide-react";

export default function AdminShipping() {
  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-serif mb-2">Shipping</h1>
          <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Logistics & Global Fulfillment</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {[
          { icon: Globe, label: "Active Regions", value: "12 countries" },
          { icon: Package, label: "Pending Shipments", value: "24 orders" },
          { icon: Clock, label: "Avg Delivery Time", value: "4.2 days" },
        ].map((item, i) => (
          <div key={i} className="bg-white p-12 border border-gray-100 shadow-sm flex flex-col items-center">
            <div className="p-4 bg-black/5 rounded-none mb-6">
              <item.icon size={32} strokeWidth={1} />
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-2">{item.label}</span>
            <p className="text-2xl font-serif">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 border border-gray-100 shadow-sm">
        <h3 className="text-sm uppercase tracking-widest font-bold mb-8 border-b border-gray-50 pb-4">Shipping Carriers</h3>
        <div className="space-y-4">
          {['DHL Express - Global', 'FedEx Priority', 'BlueDart - Domestic', 'UPS International'].map((carrier) => (
            <div key={carrier} className="flex justify-between items-center p-4 border border-gray-50 hover:border-black transition-colors cursor-pointer group">
              <span className="text-xs font-bold uppercase tracking-widest">{carrier}</span>
              <div className="flex items-center space-x-4">
                 <span className="text-[10px] uppercase tracking-widest text-green-600 font-bold">Active</span>
                 <Truck size={16} className="text-gray-300 group-hover:text-black transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
