"use client";

import React from 'react';
import { Search, Bell, Moon, Sun, SearchIcon, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export const TopBar = () => {
  return (
    <div className="h-20 px-8 flex items-center justify-between glass-morphism rounded-3xl mx-6 mt-6 mb-4 shadow-sm border border-white/40">
      <div className="flex items-center gap-6 flex-1">
        <div className="hidden lg:flex flex-col">
          <h2 className="text-lg font-bold font-grifter tracking-tight">Executive Overview</h2>
          <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-[0.2em] -mt-1">Perfume Global</span>
        </div>
        
        {/* Search Bar */}
        <div className="relative max-w-md w-full ml-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/60 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search analytics, orders, customers..." 
            className="w-full bg-white/40 border border-primary/10 rounded-2xl py-2.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 backdrop-blur-md transition-all text-sm placeholder:text-foreground/30"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Quick Actions */}
        <div className="flex items-center gap-3">
          <button className="p-2.5 rounded-xl hover:bg-white/60 transition-all relative group border border-transparent hover:border-white/40">
            <Mail className="w-5 h-5 text-primary/70" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white" />
          </button>
          <button className="p-2.5 rounded-xl hover:bg-white/60 transition-all relative group border border-transparent hover:border-white/40">
            <Bell className="w-5 h-5 text-primary/70" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white animate-pulse" />
          </button>
        </div>

        {/* Global Access Status */}
        <div className="hidden sm:flex flex-col items-end px-4 border-l border-primary/10">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-success uppercase tracking-widest leading-none">System Online</span>
            <div className="w-1.5 h-1.5 bg-success rounded-full animate-ping" />
          </div>
          <span className="text-[10px] text-foreground/30 font-bold uppercase tracking-tighter">Global Node 042</span>
        </div>

        {/* Brand Badge */}
        <div className="flex items-center gap-3 bg-white/40 px-5 py-2.5 rounded-2xl border border-white/60 backdrop-blur-xl shadow-lg shadow-primary/5 cursor-pointer hover:bg-white/60 transition-all">
          <div className="flex flex-col items-end">
            <span className="text-[9px] text-primary/60 font-bold uppercase tracking-widest">Revenue</span>
            <span className="text-sm font-bold font-grifter">$1.24M</span>
          </div>
        </div>
      </div>
    </div>
  );
};
