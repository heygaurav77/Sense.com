"use client";

import React from "react";
import { ArrowUpRight, TrendingUp, ShoppingBag, Users, DollarSign } from "lucide-react";

const StatCard = ({ label, value, trend, icon: Icon }: any) => (
  <div className="bg-white p-8 border border-gray-100 shadow-sm">
    <div className="flex justify-between items-start mb-6">
      <div className="p-3 bg-black/5 rounded-none">
        <Icon size={24} strokeWidth={1.5} />
      </div>
      <div className={`flex items-center text-xs font-bold ${trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
        {trend}
        <ArrowUpRight size={14} className="ml-1" />
      </div>
    </div>
    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-2 block">{label}</span>
    <p className="text-3xl font-serif">{value}</p>
  </div>
);

export default function AdminDashboard() {
  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-serif mb-2">Dashboard</h1>
          <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Welcome back, Admin</p>
        </div>
        <div className="text-[10px] uppercase tracking-widest font-bold border border-black px-4 py-2">
          March 2026
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard label="Total Revenue" value="$42,850" trend="+12.5%" icon={DollarSign} />
        <StatCard label="Total Orders" value="156" trend="+8.2%" icon={ShoppingBag} />
        <StatCard label="New Customers" value="48" trend="+15.0%" icon={Users} />
        <StatCard label="Conversion Rate" value="3.2%" trend="-0.5%" icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white p-8 border border-gray-100 shadow-sm">
          <h3 className="text-sm uppercase tracking-widest font-bold mb-8 border-b border-gray-50 pb-4">Recent Orders</h3>
          <div className="space-y-6">
            {[
              { id: "#AD-9082", customer: "Amrit Singh", total: "$360.00", status: "Paid" },
              { id: "#AD-9081", customer: "Isha Kapoor", total: "$1,240.00", status: "Pending" },
              { id: "#AD-9080", customer: "Rohan Varma", total: "$85.00", status: "Shipped" },
              { id: "#AD-9079", customer: "Priya Sharma", total: "$420.00", status: "Paid" },
            ].map((order) => (
              <div key={order.id} className="flex justify-between items-center text-sm border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                <div>
                  <p className="font-bold uppercase tracking-widest text-xs">{order.id} — {order.customer}</p>
                  <span className="text-[10px] text-gray-400">2 minutes ago</span>
                </div>
                <div className="text-right">
                  <p className="font-bold mb-1">{order.total}</p>
                  <span className={`text-[8px] uppercase tracking-widest font-bold px-2 py-1 rounded-none border ${
                    order.status === 'Paid' ? 'border-green-200 text-green-600 bg-green-50' : 
                    order.status === 'Shipped' ? 'border-blue-200 text-blue-600 bg-blue-50' : 
                    'border-orange-200 text-orange-600 bg-orange-50'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 border border-gray-100 shadow-sm">
          <h3 className="text-sm uppercase tracking-widest font-bold mb-8 border-b border-gray-50 pb-4">Top Performing Products</h3>
          <div className="space-y-6">
            {[
              { name: "Royal Jagannath Silk Outfit", sales: 42, revenue: "$10,080" },
              { name: "Divine Radha Ghagra", sales: 38, revenue: "$13,300" },
              { name: "Premium Laddu Gopal Dress", sales: 85, revenue: "$10,200" },
              { name: "Radha Essence Perfume", sales: 120, revenue: "$10,200" },
            ].map((prod) => (
              <div key={prod.name} className="flex justify-between items-center text-sm border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                <div>
                  <p className="font-bold uppercase tracking-widest text-xs">{prod.name}</p>
                  <span className="text-[10px] text-gray-400">{prod.sales} units sold</span>
                </div>
                <div className="text-right">
                  <p className="font-bold">{prod.revenue}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
