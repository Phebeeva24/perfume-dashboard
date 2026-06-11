"use client";

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LayoutDashboard, ShoppingBag, ArrowLeftRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export const ModeSwitch = () => {
  const pathname = usePathname();
  const router = useRouter();
  const isAdmin = pathname?.startsWith('/admin');

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100]"
    >
      <div className="bg-white/40 backdrop-blur-2xl border border-white/60 p-1.5 rounded-full shadow-2xl flex items-center gap-1">
        <button 
          onClick={() => router.push('/')}
          className={cn(
            "flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold transition-all uppercase tracking-widest",
            !isAdmin ? "bg-primary text-white shadow-lg shadow-primary/20" : "hover:bg-primary/10 text-primary/60"
          )}
        >
          <ShoppingBag size={14} />
          Shop View
        </button>
        
        <div className="w-[1px] h-4 bg-primary/10 mx-1" />

        <button 
          onClick={() => router.push('/admin')}
          className={cn(
            "flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold transition-all uppercase tracking-widest",
            isAdmin ? "bg-primary text-white shadow-lg shadow-primary/20" : "hover:bg-primary/10 text-primary/60"
          )}
        >
          <LayoutDashboard size={14} />
          Admin View
        </button>
      </div>
    </motion.div>
  );
};
