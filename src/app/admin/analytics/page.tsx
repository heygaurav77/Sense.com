"use client";

import React from "react";
import { BarChart, LineChart, PieChart, Activity } from "lucide-react";

export default function AdminAnalytics() {
  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-serif mb-2">Analytics</h1>
          <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">Deep insights into business growth</p>
        </div>
        <div className="flex space-x-4">
           <button className="btn-premium-outline !py-2 !px-4 text-[10px]">Weekly</button>
           <button className="btn-premium !py-2 !px-4 text-[10px]">Monthly</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 border border-gray-100 shadow-sm h-[400px] flex flex-col">
          <div className="flex justify-between items-center mb-12">
            <h3 className="text-xs font-bold uppercase tracking-widest">Revenue Growth</h3>
            <Activity size={16} className="text-gray-300" />
          </div>
          <div className="flex-1 flex items-end justify-between space-x-2">
            {[40, 60, 45, 90, 65, 80, 55, 75, 40, 95, 70, 85].map((h, i) => (
              <div 
                key={i} 
                className="w-full bg-black/5 hover:bg-black transition-all duration-500 cursor-pointer group relative"
                style={{ height: `${h}%` }}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  ${h * 10}k
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-6 text-[8px] uppercase tracking-tighter text-gray-400 font-bold">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
          </div>
        </div>

        <div className="bg-white p-8 border border-gray-100 shadow-sm flex flex-col">
           <div className="flex justify-between items-center mb-12">
            <h3 className="text-xs font-bold uppercase tracking-widest">Traffic Sources</h3>
            <PieChart size={16} className="text-gray-300" />
          </div>
          <div className="space-y-8">
            {[
              { label: "Direct Traffic", value: "45%", color: "bg-black" },
              { label: "Social Media", value: "30%", color: "bg-gray-400" },
              { label: "Search Engine", value: "15%", color: "bg-gray-200" },
              { label: "Referrals", value: "10%", color: "bg-gray-100" },
            ].map((source) => (
              <div key={source.label}>
                <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold mb-2">
                  <span>{source.label}</span>
                  <span>{source.value}</span>
                </div>
                <div className="w-full h-1 bg-gray-50 overflow-hidden">
                  <div className={`h-full ${source.color}`} style={{ width: source.value }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
