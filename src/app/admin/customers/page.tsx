"use client";

import React from "react";
import { Users, Mail, Phone, MapPin } from "lucide-react";

export default function AdminCustomers() {
  const customers = [
    { name: "Amrit Singh", email: "amrit@example.com", phone: "+91 98765 43210", location: "New Delhi, IN", orders: 12 },
    { name: "Isha Kapoor", email: "isha@example.com", phone: "+91 87654 32109", location: "Mumbai, IN", orders: 4 },
    { name: "Rohan Varma", email: "rohan@example.com", phone: "+91 76543 21098", location: "London, UK", orders: 2 },
    { name: "Priya Sharma", email: "priya@example.com", phone: "+91 65432 10987", location: "New York, US", orders: 8 },
  ];

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-serif mb-2">Customers</h1>
          <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Manage your global client base</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {customers.map((customer) => (
          <div key={customer.email} className="bg-white p-8 border border-gray-100 shadow-sm flex items-start space-x-6">
            <div className="w-16 h-16 bg-black text-white flex items-center justify-center text-xl font-serif rounded-none flex-shrink-0">
              {customer.name.charAt(0)}
            </div>
            <div className="space-y-4 flex-1">
               <div className="flex justify-between items-start">
                  <h3 className="text-lg font-serif">{customer.name}</h3>
                  <span className="text-[10px] uppercase tracking-widest font-bold bg-gray-50 px-2 py-1 border border-gray-100">{customer.orders} Orders</span>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3 text-xs text-gray-500">
                     <Mail size={14} />
                     <span>{customer.email}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs text-gray-500">
                     <Phone size={14} />
                     <span>{customer.phone}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs text-gray-500">
                     <MapPin size={14} />
                     <span>{customer.location}</span>
                  </div>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
