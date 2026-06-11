"use client";

import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  MoreVertical,
  ChevronRight,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  ExternalLink
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const orders = [
  { id: '#PF-9281', customer: 'Isabella Ross', country: 'Italy', date: 'June 11, 2026', total: '$840.00', status: 'Processing', items: 3 },
  { id: '#PF-9280', customer: 'Marcus Chen', country: 'Singapore', date: 'June 10, 2026', total: '$1,240.00', status: 'Shipped', items: 5 },
  { id: '#PF-9279', customer: 'Julianne Smyth', country: 'USA', date: 'June 10, 2026', total: '$450.00', status: 'Delivered', items: 2 },
  { id: '#PF-9278', customer: 'Henri Dupont', country: 'France', date: 'June 09, 2026', total: '$2,100.00', status: 'Delivered', items: 8 },
  { id: '#PF-9277', customer: 'Elena Rodriguez', country: 'Spain', date: 'June 08, 2026', total: '$140.00', status: 'Cancelled', items: 1 },
];

export default function OrdersPage() {
  return (
    <div className="flex-1 flex flex-col pb-8">
      <TopBar />
      
      <div className="px-8 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold font-grifter text-foreground">Order Management</h1>
            <p className="text-sm text-foreground/50">Track and process your global fragrance orders</p>
          </div>
          <div className="flex gap-3">
            <button className="px-5 py-3 rounded-2xl border border-primary/20 font-bold text-sm hover:bg-white/50 transition-all">
              Export History
            </button>
            <button className="bg-primary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95">
              Bulk Actions
            </button>
          </div>
        </div>

        {/* Order Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Pending', count: '12', icon: Clock, color: 'warning' },
            { label: 'Processing', count: '45', icon: Package, color: 'primary' },
            { label: 'In Transit', count: '82', icon: Truck, color: 'primary' },
            { label: 'Completed', count: '1,240', icon: CheckCircle2, color: 'success' },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-6 flex items-center gap-5">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center",
                stat.color === 'warning' && "bg-warning/10 text-warning",
                stat.color === 'primary' && "bg-primary/10 text-primary",
                stat.color === 'success' && "bg-success/10 text-success",
              )}>
                <stat.icon size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-wider">{stat.label}</span>
                <span className="text-2xl font-bold font-grifter">{stat.count}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Main Orders Table */}
        <div className="glass-card overflow-hidden">
          <div className="p-6 border-b border-primary/5 flex justify-between items-center bg-white/30 backdrop-blur-md">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative max-w-sm w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Filter by Order ID or Customer..." 
                  className="w-full bg-white/50 border border-primary/10 rounded-xl py-2.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-primary/10 hover:bg-white/50 transition-all text-xs font-bold">
                <Filter size={14} /> Advanced Filter
              </button>
            </div>
            <div className="flex gap-2">
              {['All', 'Active', 'Completed', 'Cancelled'].map((tab) => (
                <button 
                  key={tab}
                  className={cn(
                    "px-4 py-2 text-[10px] font-bold rounded-lg transition-all uppercase tracking-widest",
                    tab === 'All' ? "bg-primary text-white shadow-md shadow-primary/20" : "hover:bg-primary/10 text-primary/60"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-primary/5 bg-primary/2">
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Order ID</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Customer</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Date</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Total Value</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Status</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, i) => (
                <tr key={i} className="group border-b border-primary/5 hover:bg-white/40 transition-all cursor-pointer">
                  <td className="p-5 font-bold text-primary text-sm">{order.id}</td>
                  <td className="p-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">{order.customer}</span>
                      <span className="text-[10px] text-foreground/40 font-medium uppercase tracking-tighter">{order.country}</span>
                    </div>
                  </td>
                  <td className="p-5 text-sm text-foreground/60">{order.date}</td>
                  <td className="p-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">{order.total}</span>
                      <span className="text-[10px] text-foreground/30 font-medium">{order.items} Items</span>
                    </div>
                  </td>
                  <td className="p-5">
                    <div className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit border",
                      order.status === 'Processing' && "bg-primary/10 text-primary border-primary/10",
                      order.status === 'Shipped' && "bg-info/10 text-info border-info/10",
                      order.status === 'Delivered' && "bg-success/10 text-success border-success/10",
                      order.status === 'Cancelled' && "bg-error/10 text-error border-error/10",
                    )}>
                      {order.status}
                    </div>
                  </td>
                  <td className="p-5">
                    <div className="flex items-center gap-2">
                       <button className="p-2 hover:bg-primary/10 rounded-xl transition-all text-primary">
                        <ExternalLink size={16} />
                      </button>
                      <button className="p-2 hover:bg-primary/10 rounded-xl transition-all">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-6 bg-primary/2 flex justify-between items-center border-t border-primary/5">
            <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Showing 5 of 12,402 Global Orders</span>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-white/50 rounded-xl text-xs font-bold border border-primary/10 hover:bg-white transition-all">Prev</button>
              <button className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold shadow-md shadow-primary/20">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
