"use client";

import React, { useState } from 'react';
import { TopBar } from '@/components/TopBar';
import { KPICard } from '@/components/KPICard';
import { cn } from '@/lib/utils';
import { 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Globe, 
  ArrowUpRight, 
  Layers, 
  MoreHorizontal,
  ChevronRight,
  TrendingUp,
  PackageCheck,
  Smile,
  Box,
  Droplets,
  Wind,
  Flower2,
  Star as StarIcon,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer 
} from 'recharts';

const revenueData = [
  { name: 'Jan', revenue: 45000, target: 40000 },
  { name: 'Feb', revenue: 52000, target: 40000 },
  { name: 'Mar', revenue: 48000, target: 45000 },
  { name: 'Apr', revenue: 61000, target: 50000 },
  { name: 'May', revenue: 55000, target: 50000 },
  { name: 'Jun', revenue: 67000, target: 55000 },
];

const csatData = [
  { name: 'Mon', score: 4.2 },
  { name: 'Tue', score: 4.5 },
  { name: 'Wed', score: 4.3 },
  { name: 'Thu', score: 4.8 },
  { name: 'Fri', score: 4.6 },
  { name: 'Sat', score: 4.9 },
  { name: 'Sun', score: 4.7 },
];

const inventoryData = [
  { id: 'INV-001', name: 'Royal Oud Custom', category: 'Perfume', stock: 45, price: '$240', status: 'In Stock' },
  { id: 'INV-002', name: 'Lavender Dream', category: 'Candle', stock: 12, price: '$45', status: 'Low Stock' },
  { id: 'INV-003', name: 'Midnight Jasmine', category: 'Perfume', stock: 82, price: '$180', status: 'In Stock' },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'finance' | 'csat' | 'inventory'>('finance');

  return (
    <div className="flex-1 flex flex-col pb-8">
      <TopBar />
      
      <div className="px-8 space-y-8">
        {/* Tab Switcher */}
        <div className="flex items-center justify-center">
          <div className="flex bg-primary/10 p-1.5 rounded-2xl backdrop-blur-md border border-primary/20 shadow-lg">
            {[
              { id: 'finance', label: 'Finance', icon: DollarSign },
              { id: 'csat', label: 'Customer Satisfaction', icon: Smile },
              { id: 'inventory', label: 'Inventory', icon: Box },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 relative overflow-hidden",
                  activeTab === tab.id 
                    ? "bg-white text-primary shadow-md scale-100" 
                    : "text-foreground/40 hover:text-foreground/60 hover:bg-white/30 scale-95"
                )}
              >
                <tab.icon size={16} />
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary/5 -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'finance' && (
            <motion.div
              key="finance"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {/* KPI Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard title="Total Revenue" value="$1.24M" icon={DollarSign} trend={12.5} label="vs last month" color="primary" />
                <KPICard title="Total Orders" value="4,230" icon={ShoppingBag} trend={8.2} label="vs last month" color="success" />
                <KPICard title="Active Customers" value="1,240" icon={Users} trend={5.1} label="vs last month" color="warning" />
                <KPICard title="Net Growth" value="+18.2%" icon={TrendingUp} trend={2.0} label="new expansion" color="primary" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-card p-8 flex flex-col gap-6">
                  <h3 className="text-xl font-bold font-grifter">Revenue Analytics</h3>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={revenueData}>
                        <defs>
                          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#D4B9B0" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#D4B9B0" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5D9F2" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 600, fill: '#1C1917', opacity: 0.5 }} dy={10} />
                        <YAxis hide />
                        <RechartsTooltip 
                          contentStyle={{ borderRadius: '16px', border: '1px solid rgba(197,160,89,0.2)', boxShadow: '0 8px 32px 0 rgba(197,160,89,0.1)', backdropFilter: 'blur(8px)', background: 'rgba(255, 255, 255, 0.9)' }}
                          itemStyle={{ fontSize: '12px', fontWeight: 'bold', color: '#1C1917' }}
                        />
                        <Area type="monotone" dataKey="revenue" stroke="#D4B9B0" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="glass-card p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold font-grifter mb-6">Financial Summary</h3>
                    <div className="space-y-6">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-foreground/50">Gross Margin</span>
                        <span className="text-lg font-bold text-primary">64.5%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-foreground/50">OpEx Ratio</span>
                        <span className="text-lg font-bold">12.2%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-foreground/50">EBITDA</span>
                        <span className="text-lg font-bold text-success">$412K</span>
                      </div>
                    </div>
                  </div>
                  <button className="mt-8 w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all">
                    Generate Report
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'csat' && (
            <motion.div
              key="csat"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { label: 'Avg Rating', value: '4.7', sub: '/ 5.0', icon: Smile, color: 'success' },
                  { label: 'NPS Score', value: '72', sub: 'Excellent', icon: TrendingUp, color: 'primary' },
                  { label: 'Positive', value: '89%', sub: '+3%', icon: Smile, color: 'success' },
                  { label: 'Response', value: '94%', sub: '2h avg', icon: MessageSquare, color: 'warning' },
                ].map((stat, i) => (
                  <div key={i} className="glass-card p-6 flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">{stat.label}</span>
                      <stat.icon size={18} className={cn(
                        stat.color === 'success' && "text-success",
                        stat.color === 'primary' && "text-primary",
                        stat.color === 'warning' && "text-warning",
                      )} />
                    </div>
                    <div className="flex items-end gap-2">
                      <h2 className="text-3xl font-bold font-grifter">{stat.value}</h2>
                      <span className="text-[10px] font-bold text-foreground/40 pb-1">{stat.sub}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="glass-card p-8">
                <h3 className="text-xl font-bold font-grifter mb-6">Satisfaction Trend</h3>
                <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={csatData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5D9F2" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#1C1917', opacity: 0.5 }} />
                      <YAxis hide domain={[0, 5]} />
                      <RechartsTooltip />
                      <Area type="monotone" dataKey="score" stroke="#D4B9B0" strokeWidth={3} fill="#D4B9B0" fillOpacity={0.1} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'inventory' && (
            <motion.div
              key="inventory"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { label: 'Total Items', value: '1,420', icon: Box },
                  { label: 'Perfumes', value: '840', icon: Droplets },
                  { label: 'Candles', value: '320', icon: Wind },
                  { label: 'Flowers', value: '260', icon: Flower2 },
                ].map((stat, i) => (
                  <div key={i} className="glass-card p-6 flex flex-col gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-2">
                      <stat.icon size={16} />
                    </div>
                    <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">{stat.label}</span>
                    <h2 className="text-3xl font-bold font-grifter">{stat.value}</h2>
                  </div>
                ))}
              </div>

              <div className="glass-card overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-primary/5 bg-primary/5">
                      <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Product</th>
                      <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Stock</th>
                      <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventoryData.map((item, i) => (
                      <tr key={i} className="border-b border-primary/5 hover:bg-white/40 transition-all">
                        <td className="p-5">
                          <div className="flex flex-col">
                            <span className="text-sm font-bold">{item.name}</span>
                            <span className="text-[10px] text-foreground/30">{item.category}</span>
                          </div>
                        </td>
                        <td className="p-5 text-sm font-bold">{item.stock}</td>
                        <td className="p-5">
                          <span className={cn(
                            "px-2 py-0.5 rounded-full text-[8px] font-bold uppercase",
                            item.status === 'In Stock' ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                          )}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
