"use client";

import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownRight,
  PieChart,
  Calendar,
  Download
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

const data = [
  { name: 'Perfumes', value: 540000, color: '#D4B9B0' },
  { name: 'Candles', value: 280000, color: '#E8DED3' },
  { name: 'Flowers', value: 420000, color: '#F4EBE2' },
];

export default function FinancePage() {
  return (
    <div className="flex-1 flex flex-col pb-8">
      <TopBar />
      
      <div className="px-8 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold font-grifter">Financial Management</h1>
            <p className="text-sm text-foreground/50">Comprehensive revenue and expense tracking across all business units</p>
          </div>
          <button className="bg-primary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95">
            <Download size={20} /> Export Financial Report
          </button>
        </div>

        {/* Financial KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-8 flex flex-col gap-4 bg-gradient-to-br from-primary/5 to-transparent">
            <div className="flex justify-between items-center">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                <TrendingUp size={24} />
              </div>
              <span className="text-xs font-bold text-success flex items-center gap-1 bg-success/10 px-2 py-1 rounded-full">
                <ArrowUpRight size={14} /> +18.4%
              </span>
            </div>
            <div className="flex flex-col mt-2">
              <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest leading-none mb-1">Total Revenue</span>
              <h2 className="text-4xl font-bold font-grifter tracking-tighter">$1,240,500</h2>
              <p className="text-xs text-foreground/30 mt-2 font-medium">Fiscal year to date performance</p>
            </div>
          </div>

          <div className="glass-card p-8 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <div className="w-12 h-12 bg-error/10 rounded-2xl flex items-center justify-center text-error">
                <TrendingDown size={24} />
              </div>
              <span className="text-xs font-bold text-error flex items-center gap-1 bg-error/10 px-2 py-1 rounded-full">
                <ArrowDownRight size={14} /> +5.2%
              </span>
            </div>
            <div className="flex flex-col mt-2">
              <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest leading-none mb-1">Total Expenses</span>
              <h2 className="text-4xl font-bold font-grifter tracking-tighter">$398,200</h2>
              <p className="text-xs text-foreground/30 mt-2 font-medium">Marketing, shipping & production</p>
            </div>
          </div>

          <div className="glass-card p-8 flex flex-col gap-4 bg-gradient-to-br from-success/5 to-transparent">
            <div className="flex justify-between items-center">
              <div className="w-12 h-12 bg-success/10 rounded-2xl flex items-center justify-center text-success">
                <PieChart size={24} />
              </div>
              <span className="text-xs font-bold text-success flex items-center gap-1 bg-success/10 px-2 py-1 rounded-full">
                <ArrowUpRight size={14} /> +22.1%
              </span>
            </div>
            <div className="flex flex-col mt-2">
              <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest leading-none mb-1">Net Profit</span>
              <h2 className="text-4xl font-bold font-grifter tracking-tighter">$842,300</h2>
              <p className="text-xs text-foreground/30 mt-2 font-medium">Post-tax global net earnings</p>
            </div>
          </div>
        </div>

        {/* Financial Analytics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Revenue by Unit */}
          <div className="glass-card p-8 flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold font-grifter">Revenue by Product Unit</h3>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-primary/10 rounded-xl transition-all opacity-50"><Calendar size={20} /></button>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5D9F2" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#1A1231', opacity: 0.5 }} />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: 'rgba(165, 148, 249, 0.05)' }}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 8px 32px 0 rgba(165, 148, 249, 0.1)' }}
                  />
                  <Bar dataKey="value" radius={[12, 12, 0, 0]}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Financial Transactions */}
          <div className="glass-card p-8 flex flex-col gap-6">
            <h3 className="text-xl font-bold font-grifter">Recent Transactions</h3>
            <div className="space-y-4">
              {[
                { title: 'Shopify Global Payout', type: 'Income', amount: '+$42,150.00', date: 'Jun 11, 2026', icon: CreditCard, color: 'success' },
                { title: 'DHL Worldwide Logistics', type: 'Logistics', amount: '-$12,402.50', date: 'Jun 10, 2026', icon: ArrowDownRight, color: 'error' },
                { title: 'Fragrance Material Import', type: 'Inventory', amount: '-$8,500.00', date: 'Jun 10, 2026', icon: ArrowDownRight, color: 'error' },
                { title: 'Custom Scent Development', type: 'Service', amount: '+$2,800.00', date: 'Jun 09, 2026', icon: DollarSign, color: 'success' },
              ].map((tx, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/50 transition-all group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center",
                      tx.color === 'success' ? "bg-success/10 text-success" : "bg-error/10 text-error"
                    )}>
                      <tx.icon size={18} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">{tx.title}</span>
                      <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-wider">{tx.type} • {tx.date}</span>
                    </div>
                  </div>
                  <div className={cn(
                    "font-bold text-sm",
                    tx.color === 'success' ? "text-success" : "text-error"
                  )}>
                    {tx.amount}
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-2 w-full py-3 border-2 border-primary/10 rounded-2xl text-primary font-bold text-sm hover:bg-primary/5 transition-all">
              View Detailed Ledger
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
