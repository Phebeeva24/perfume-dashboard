"use client";

import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  Globe, 
  Map, 
  MapPin, 
  TrendingUp, 
  Users, 
  DollarSign, 
  ArrowUpRight,
  ChevronRight,
  Compass
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const countriesSales = [
  { country: 'United States', code: 'US', revenue: '$420,000', orders: 1240, growth: '+12.5%', customers: 840 },
  { country: 'United Kingdom', code: 'GB', revenue: '$280,000', orders: 840, growth: '+8.2%', customers: 560 },
  { country: 'France', code: 'FR', revenue: '$210,000', orders: 620, growth: '+15.4%', customers: 410 },
  { country: 'Germany', code: 'DE', revenue: '$185,000', orders: 540, growth: '+5.1%', customers: 380 },
  { country: 'Japan', code: 'JP', revenue: '$140,000', orders: 410, growth: '+22.0%', customers: 290 },
];

export default function CountriesPage() {
  return (
    <div className="flex-1 flex flex-col pb-8">
      <TopBar />
      
      <div className="px-8 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold font-grifter">Global Market Analytics</h1>
            <p className="text-sm text-foreground/50">Country-wise performance and regional business intelligence</p>
          </div>
          <div className="flex gap-4 bg-white/40 p-2 rounded-2xl border border-white/60">
             <button className="px-4 py-2 bg-primary text-white text-[10px] font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center gap-2 uppercase tracking-widest">
              <Map size={14} /> Map View
            </button>
            <button className="px-4 py-2 hover:bg-primary/10 text-primary text-[10px] font-bold rounded-xl transition-all flex items-center gap-2 uppercase tracking-widest">
              <Globe size={14} /> List View
            </button>
          </div>
        </div>

        {/* Regional Market Presence */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {[
            { region: 'North America', share: '34%', status: 'Dominant', color: 'primary' },
            { region: 'Europe', share: '42%', status: 'Growing', color: 'success' },
            { region: 'Asia Pacific', share: '18%', status: 'Emerging', color: 'warning' },
            { region: 'Rest of World', share: '6%', status: 'Secondary', color: 'error' },
          ].map((region, i) => (
            <div key={i} className="glass-card p-6 flex flex-col gap-2 relative overflow-hidden">
               <div className={cn(
                  "absolute -right-4 -top-4 w-16 h-16 rounded-full opacity-10",
                  region.color === 'primary' && "bg-primary",
                  region.color === 'success' && "bg-success",
                  region.color === 'warning' && "bg-warning",
                  region.color === 'error' && "bg-error",
               )} />
               <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">{region.region}</span>
               <div className="flex items-center gap-3 mt-1">
                 <span className="text-3xl font-bold font-grifter">{region.share}</span>
                 <span className={cn(
                   "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter",
                   region.color === 'primary' && "bg-primary/10 text-primary",
                   region.color === 'success' && "bg-success/10 text-success",
                   region.color === 'warning' && "bg-warning/10 text-warning",
                   region.color === 'error' && "bg-error/10 text-error",
                 )}>{region.status}</span>
               </div>
            </div>
          ))}
        </div>

        {/* Global Sales Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Interactive Map Placeholder */}
           <div className="lg:col-span-2 glass-card h-[500px] flex items-center justify-center relative overflow-hidden bg-gradient-to-tr from-primary/5 to-transparent">
              <div className="flex flex-col items-center gap-4 z-10 text-center px-12">
                <div className="w-16 h-16 bg-white/50 backdrop-blur-xl rounded-2xl flex items-center justify-center text-primary shadow-2xl border border-white/60">
                   <Compass size={32} className="animate-spin-slow" />
                </div>
                <h3 className="text-2xl font-bold font-grifter">Interactive Global Sales Map</h3>
                <p className="text-sm text-foreground/40 font-medium italic">High-fidelity SVG map layer loading... Live tracking 42 global nodes across 12 countries.</p>
                <button className="mt-4 px-8 py-3 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all">
                   Initialize Real-time Tracking
                </button>
              </div>
              {/* Decorative elements */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                 <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary rounded-full animate-ping" />
                 <div className="absolute top-1/2 left-3/4 w-4 h-4 bg-primary rounded-full animate-ping [animation-delay:1s]" />
                 <div className="absolute bottom-1/4 left-1/2 w-4 h-4 bg-primary rounded-full animate-ping [animation-delay:2s]" />
              </div>
           </div>

           {/* Country Rankings */}
           <div className="glass-card flex flex-col overflow-hidden">
              <div className="p-6 border-b border-primary/5 bg-primary/2">
                 <h3 className="text-lg font-bold font-grifter">Top Countries</h3>
                 <span className="text-[10px] text-foreground/30 font-bold uppercase tracking-widest">Ranked by global revenue share</span>
              </div>
              <div className="divide-y divide-primary/5">
                 {countriesSales.map((item, i) => (
                    <div key={i} className="p-5 flex items-center justify-between hover:bg-white/40 transition-all cursor-pointer group">
                       <div className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-xs uppercase">
                             {item.code}
                          </div>
                          <div className="flex flex-col">
                             <span className="text-sm font-bold group-hover:text-primary transition-colors">{item.country}</span>
                             <span className="text-[10px] text-foreground/30 font-bold">{item.orders} Global Orders</span>
                          </div>
                       </div>
                       <div className="flex flex-col items-end">
                          <span className="text-sm font-bold text-foreground">{item.revenue}</span>
                          <span className="text-[9px] font-bold text-success flex items-center gap-0.5">
                             <ArrowUpRight size={10} /> {item.growth}
                          </span>
                       </div>
                    </div>
                 ))}
              </div>
              <button className="m-6 py-3 border-2 border-primary/10 rounded-2xl text-primary font-bold text-sm hover:bg-primary/5 transition-all flex items-center justify-center gap-2">
                 View All Markets <ChevronRight size={16} />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
