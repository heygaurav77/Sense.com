"use client";

import React from "react";
import { Search, Filter, Download, MoreHorizontal, Zap } from "lucide-react";

export default function AdminOrders() {
  const orders = [
    { id: "#AD-9082", date: "Mar 12, 2026", customer: "Amrit Singh", items: 2, total: "$360.00", payment: "Stripe", status: "Paid" },
    { id: "#AD-9081", date: "Mar 11, 2026", customer: "Isha Kapoor", items: 4, total: "$1,240.00", payment: "Razorpay", status: "Processing" },
    { id: "#AD-9080", date: "Mar 11, 2026", customer: "Rohan Varma", items: 1, total: "$85.00", payment: "Stripe", status: "Shipped" },
    { id: "#AD-9079", date: "Mar 10, 2026", customer: "Priya Sharma", items: 3, total: "$420.00", payment: "Stripe", status: "Paid" },
    { id: "#AD-9078", date: "Mar 10, 2026", customer: "Rahul Mehta", items: 5, total: "$2,100.00", payment: "Razorpay", status: "Delivered" },
  ];

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-serif mb-2">Orders</h1>
          <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Manage customer transactions</p>
        </div>
        <button className="btn-premium flex items-center space-x-2">
          <Download size={14} />
          <span>Export CSV</span>
        </button>
      </div>

      <div className="bg-white border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search by ID or customer..." 
              className="w-full pl-10 pr-4 py-2 text-xs uppercase tracking-widest bg-white border border-gray-100 outline-none focus:border-black"
            />
          </div>
          <div className="flex space-x-4">
            <button className="flex items-center space-x-2 p-2 border border-gray-100 bg-white text-[10px] uppercase tracking-widest font-bold">
              <Filter size={14} />
              <span>Filters</span>
            </button>
          </div>
        </div>

        <table className="w-full text-left">
          <thead className="bg-gray-50/50 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">
            <tr>
              <th className="px-8 py-6">Order ID</th>
              <th className="px-8 py-6">Date</th>
              <th className="px-8 py-6">Customer</th>
              <th className="px-8 py-6">Priority</th>
              <th className="px-8 py-6">Total</th>
              <th className="px-8 py-6">Status</th>
              <th className="px-8 py-6"></th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {orders.map((order, idx) => (
              <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50/30 transition-colors">
                <td className="px-8 py-6 font-bold uppercase tracking-widest text-xs">{order.id}</td>
                <td className="px-8 py-6 text-gray-500">{order.date}</td>
                <td className="px-8 py-6 font-medium">{order.customer}</td>
                <td className="px-8 py-6">
                  {idx % 3 === 0 ? (
                    <span className="flex items-center space-x-2 text-[8px] font-bold text-red-600 bg-red-50 border border-red-100 px-2 py-1 uppercase tracking-widest">
                       <Zap size={10} className="fill-red-600" />
                       <span>SENSE RUSH</span>
                    </span>
                  ) : (
                    <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">Standard</span>
                  )}
                </td>
                <td className="px-8 py-6 font-bold">{order.total}</td>
                <td className="px-8 py-6">
                  <span className={`text-[8px] uppercase tracking-widest font-bold px-3 py-1.5 border ${
                    order.status === 'Paid' ? 'border-green-200 text-green-600 bg-green-50' : 
                    order.status === 'Shipped' ? 'border-blue-200 text-blue-600 bg-blue-50' : 
                    order.status === 'Processing' ? 'border-orange-200 text-orange-600 bg-orange-50' :
                    'border-gray-200 text-gray-400 bg-gray-50'
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <MoreHorizontal size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
