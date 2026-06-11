"use client";

import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  Users, 
  UserPlus, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Star,
  ChevronRight,
  MoreHorizontal
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const customers = [
  { name: 'Isabella Ross', country: 'Italy', ltv: '$4,200', frequency: 'High', status: 'VIP', joined: 'Jan 2026' },
  { name: 'Marcus Chen', country: 'Singapore', ltv: '$1,850', frequency: 'Medium', status: 'Repeat', joined: 'Mar 2026' },
  { name: 'Julianne Smyth', country: 'USA', ltv: '$950', frequency: 'Low', status: 'New', joined: 'May 2026' },
  { name: 'Henri Dupont', country: 'France', ltv: '$3,100', frequency: 'High', status: 'VIP', joined: 'Feb 2026' },
];

export default function CustomersPage() {
  return (
    <div className="flex-1 flex flex-col pb-8">
      <TopBar />
      
      <div className="px-8 space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold font-grifter">Global Customers</h1>
            <p className="text-sm text-foreground/50">Analytics and management for your worldwide customer base</p>
          </div>
          <button className="bg-primary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95">
            <UserPlus size={20} /> Add Customer
          </button>
        </div>

        {/* Segmentation Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'VIP Status', count: '142', color: 'bg-success' },
            { label: 'Repeat Customers', count: '842', color: 'bg-primary' },
            { label: 'Recently Joined', count: '56', color: 'bg-warning' },
            { label: 'Churn Risk', count: '12', color: 'bg-error' },
          ].map((seg, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.02 }}
              className="glass-card p-6 flex flex-col gap-2 cursor-pointer border-b-4"
              style={{ borderBottomColor: `var(--${seg.color.split('-')[1]})` }}
            >
              <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">{seg.label}</span>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold font-grifter">{seg.count}</span>
                <span className="text-xs text-success font-bold mb-1">+4.2%</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Customer Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {customers.map((customer, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 group hover:shadow-xl transition-all border border-white/40"
            >
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-xl font-grifter">
                    {customer.name.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold">{customer.name}</h3>
                      {customer.status === 'VIP' && <Star size={14} className="fill-warning text-warning" />}
                    </div>
                    <div className="flex items-center gap-2 text-foreground/40 mt-1">
                      <MapPin size={12} />
                      <span className="text-xs font-semibold">{customer.country}</span>
                    </div>
                  </div>
                </div>
                <div className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                  customer.status === 'VIP' && "bg-success/10 text-success",
                  customer.status === 'Repeat' && "bg-primary/10 text-primary",
                  customer.status === 'New' && "bg-warning/10 text-warning",
                )}>
                  {customer.status}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-primary/5">
                <div className="flex flex-col">
                  <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-wider">Lifetime Value</span>
                  <span className="text-base font-bold font-grifter text-primary">{customer.ltv}</span>
                </div>
                <div className="flex flex-col border-l border-primary/5 pl-4">
                  <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-wider">Purchase Freq.</span>
                  <span className="text-base font-bold">{customer.frequency}</span>
                </div>
                <div className="flex flex-col border-l border-primary/5 pl-4">
                  <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-wider">Member Since</span>
                  <span className="text-base font-bold">{customer.joined}</span>
                </div>
              </div>

              <div className="flex gap-2 mt-6">
                <button className="flex-1 py-2.5 bg-primary/5 hover:bg-primary/10 text-primary rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2">
                  <Mail size={14} /> Send Email
                </button>
                <button className="flex-1 py-2.5 bg-primary/5 hover:bg-primary/10 text-primary rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2">
                  <Clock size={14} /> History
                </button>
                <button className="p-2.5 bg-primary/5 hover:bg-primary/10 text-primary rounded-xl text-xs font-bold transition-all">
                  <MoreHorizontal size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
