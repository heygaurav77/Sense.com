"use client";

import React from "react";
import Link from "next/link";
import { LayoutDashboard, ShoppingBag, Users, Truck, BarChart3, Settings, LogOut, Package } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: "Dashboard", href: "/admin" },
    { icon: <ShoppingBag size={20} />, label: "Orders", href: "/admin/orders" },
    { icon: <Package size={20} />, label: "Products", href: "/admin/products" },
    { icon: <Users size={20} />, label: "Customers", href: "/admin/customers" },
    { icon: <Truck size={20} />, label: "Shipping", href: "/admin/shipping" },
    { icon: <BarChart3 size={20} />, label: "Analytics", href: "/admin/analytics" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-black text-white flex flex-col">
        <div className="p-8">
          <Link href="/" className="text-2xl font-serif font-bold tracking-tighter">
            SENSE.
          </Link>
          <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400 block mt-1">Admin Panel</span>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-8">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center space-x-4 px-4 py-3 hover:bg-white/10 transition-colors uppercase tracking-widest text-[10px] font-bold"
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-white/10">
          <Link href="/logout" className="flex items-center space-x-4 px-4 py-3 hover:text-red-400 transition-colors uppercase tracking-widest text-[10px] font-bold">
            <LogOut size={20} />
            <span>Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-12 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
