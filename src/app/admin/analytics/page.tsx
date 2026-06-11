"use client";

import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Package, 
  Zap, 
  Search,
  Filter,
  Calendar,
  Layers,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const growthData = [
  { name: 'Jan', revenue: 4000, customers: 2400 },
  { name: 'Feb', revenue: 3000, customers: 1398 },
  { name: 'Mar', revenue: 9800, customers: 2000 },
  { name: 'Apr', revenue: 3908, customers: 2780 },
  { name: 'May', revenue: 4800, customers: 1890 },
  { name: 'Jun', revenue: 3800, customers: 2390 },
  { name: 'Jul', revenue: 4300, customers: 3490 },
];

export default function AnalyticsPage() {
  return (
    <div className="flex-1 flex flex-col pb-8">
      <TopBar />
      
      <div className="px-8 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold font-grifter">Business Intelligence</h1>
            <p className="text-sm text-foreground/50">Advanced data analytics for smart luxury brand management</p>
          </div>
          <div className="flex bg-white/40 p-1.5 rounded-2xl border border-white/60 backdrop-blur-xl">
            {['Week', 'Month', 'Quarter', 'Year'].map((p) => (
              <button 
                key={p} 
                className={cn(
                  "px-4 py-2 text-[10px] font-bold rounded-xl transition-all uppercase tracking-widest",
                  p === 'Month' ? "bg-primary text-white shadow-lg shadow-primary/20" : "hover:bg-primary/10 text-primary/60"
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Analytics KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Conversion Rate', value: '4.2%', change: '+1.2%', icon: Zap, color: 'primary' },
            { label: 'Avg Order Value', value: '$184', change: '+$14', icon: Package, color: 'success' },
            { label: 'Retention Rate', value: '72%', change: '+5.4%', icon: Users, color: 'warning' },
            { label: 'Market Velocity', value: 'High', change: 'Stable', icon: TrendingUp, color: 'primary' },
          ].map((kpi, i) => (
            <div key={i} className="glass-card p-6 flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center",
                  kpi.color === 'primary' && "bg-primary/10 text-primary",
                  kpi.color === 'success' && "bg-success/10 text-success",
                  kpi.color === 'warning' && "bg-warning/10 text-warning",
                )}>
                  <kpi.icon size={20} />
                </div>
                <span className="text-[10px] font-bold text-success bg-success/10 px-2 py-1 rounded-full">{kpi.change}</span>
              </div>
              <div className="flex flex-col mt-2">
                <span className="text-[10px] text-foreground/30 font-bold uppercase tracking-widest leading-none mb-1">{kpi.label}</span>
                <span className="text-2xl font-bold font-grifter">{kpi.value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Revenue & Customer Growth */}
          <div className="lg:col-span-2 glass-card p-8 flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold font-grifter">Growth Trends</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-[10px] font-bold uppercase text-foreground/40">Revenue</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                  <span className="text-[10px] font-bold uppercase text-foreground/40">Customers</span>
                </div>
              </div>
            </div>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={growthData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#A594F9" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#A594F9" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorCust" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#CDC1FF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#CDC1FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5D9F2" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 600, fill: '#1A1231', opacity: 0.5 }} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 8px 32px 0 rgba(165, 148, 249, 0.1)' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#A594F9" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                  <Area type="monotone" dataKey="customers" stroke="#CDC1FF" strokeWidth={3} fillOpacity={1} fill="url(#colorCust)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Insights Card */}
          <div className="glass-card p-8 flex flex-col gap-6 bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center text-primary">
                <Sparkles size={20} />
              </div>
              <h3 className="text-xl font-bold font-grifter">AI Insights</h3>
            </div>
            
            <div className="space-y-6">
              {[
                { title: 'Demand Forecast', desc: 'Predicting 24% increase in Lavender Perfume sales next month.', type: 'positive' },
                { title: 'Stock Optimization', desc: 'Replenish Amber Candle stock within 5 days to avoid disruption.', type: 'alert' },
                { title: 'Customer Churn', desc: 'Segment 4 (EU New Customers) shows 5% risk of inactivity.', type: 'warning' },
              ].map((insight, i) => (
                <div key={i} className="flex flex-col gap-2 p-4 bg-white/40 rounded-2xl border border-white/60">
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      insight.type === 'positive' && "bg-success",
                      insight.type === 'alert' && "bg-error",
                      insight.type === 'warning' && "bg-warning",
                    )} />
                    <span className="text-xs font-bold text-foreground/80">{insight.title}</span>
                  </div>
                  <p className="text-xs text-foreground/50 leading-relaxed font-medium">{insight.desc}</p>
                </div>
              ))}
            </div>

            <button className="mt-4 w-full py-4 bg-primary text-white rounded-2xl font-bold text-sm shadow-xl shadow-primary/20 flex items-center justify-center gap-2 hover:scale-[1.02] transition-all">
              Execute Automated Actions <Layers size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
