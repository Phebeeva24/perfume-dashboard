"use client";

import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  MoreVertical,
  ArrowUpDown,
  Box,
  Droplets,
  Flower2,
  Wind
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const inventoryData = [
  { id: 'INV-001', name: 'Royal Oud Custom', category: 'Perfume', stock: 45, price: '$240', status: 'In Stock' },
  { id: 'INV-002', name: 'Lavender Dream', category: 'Candle', stock: 12, price: '$45', status: 'Low Stock' },
  { id: 'INV-003', name: 'Midnight Jasmine', category: 'Perfume', stock: 82, price: '$180', status: 'In Stock' },
  { id: 'INV-004', name: 'White Silk Roses', category: 'Flower', stock: 0, price: '$120', status: 'Out of Stock' },
  { id: 'INV-005', name: 'Amber Glow', category: 'Candle', stock: 34, price: '$55', status: 'In Stock' },
];

export default function InventoryPage() {
  return (
    <div className="flex-1 flex flex-col pb-8">
      <TopBar />
      
      <div className="px-8 space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold font-grifter">Inventory Management</h1>
            <p className="text-sm text-foreground/50">Manage your global stock across all fragrance categories</p>
          </div>
          <button className="bg-primary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95">
            <Plus size={20} /> Add New Product
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Items', value: '1,420', icon: Box },
            { label: 'Perfumes', value: '840', icon: Droplets },
            { label: 'Candles', value: '320', icon: Wind },
            { label: 'Flowers', value: '260', icon: Flower2 },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <stat.icon size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-wider">{stat.label}</span>
                <span className="text-lg font-bold">{stat.value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Table Controls */}
        <div className="glass-card p-4 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-4 flex-1 min-w-[300px]">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search inventory..." 
                className="w-full bg-white/40 border border-primary/10 rounded-xl py-2 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-primary/10 hover:bg-white/50 transition-all text-sm font-semibold">
              <Filter size={16} /> Filter
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-xl border border-primary/10 hover:bg-white/50 transition-all opacity-50 hover:opacity-100">
              <Download size={18} />
            </button>
            <div className="w-[1px] h-6 bg-primary/10 mx-2" />
            <button className="text-sm font-bold text-primary px-4">Export CSV</button>
          </div>
        </div>

        {/* Inventory Table */}
        <div className="glass-card overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-primary/5 bg-primary/5">
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Product ID</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Name</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Category</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Stock Level</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Price</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Status</th>
                <th className="p-5 w-10"></th>
              </tr>
            </thead>
            <tbody>
              {inventoryData.map((item, i) => (
                <tr key={i} className="group border-b border-primary/5 hover:bg-white/40 transition-all cursor-pointer">
                  <td className="p-5 text-sm font-bold text-primary">{item.id}</td>
                  <td className="p-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">{item.name}</span>
                      <span className="text-[10px] text-foreground/30 font-medium">SKU: {item.id}-TX</span>
                    </div>
                  </td>
                  <td className="p-5">
                    <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-primary/5 text-primary border border-primary/10">{item.category}</span>
                  </td>
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-1.5 bg-foreground/5 rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full rounded-full transition-all duration-1000",
                            item.stock > 50 ? "bg-success" : item.stock > 10 ? "bg-warning" : "bg-error"
                          )} 
                          style={{ width: `${Math.min(item.stock, 100)}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold">{item.stock}</span>
                    </div>
                  </td>
                  <td className="p-5 text-sm font-bold">{item.price}</td>
                  <td className="p-5">
                    <div className={cn(
                      "flex items-center gap-2 text-[10px] font-bold px-3 py-1 transparent-glow rounded-full uppercase tracking-wider w-fit",
                      item.status === 'In Stock' && "bg-success/10 text-success border border-success/20",
                      item.status === 'Low Stock' && "bg-warning/10 text-warning border border-warning/20",
                      item.status === 'Out of Stock' && "bg-error/10 text-error border border-error/20"
                    )}>
                      <div className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        item.status === 'In Stock' && "bg-success",
                        item.status === 'Low Stock' && "bg-warning",
                        item.status === 'Out of Stock' && "bg-error"
                      )} />
                      {item.status}
                    </div>
                  </td>
                  <td className="p-5">
                    <button className="opacity-0 group-hover:opacity-100 p-2 hover:bg-primary/10 rounded-xl transition-all">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-5 bg-primary/5 flex justify-between items-center">
            <span className="text-xs text-foreground/40 font-bold uppercase">Showing 5 of 1,420 items</span>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-white rounded-xl text-xs font-bold border border-primary/10 opacity-50">Previous</button>
              <button className="px-4 py-2 bg-white rounded-xl text-xs font-bold border border-primary/10 shadow-sm">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
