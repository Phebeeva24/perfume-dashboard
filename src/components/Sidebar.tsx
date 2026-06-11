"use client";

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Box, 
  ShoppingBag, 
  DollarSign, 
  BarChart3, 
  Globe, 
  FileText, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Briefcase,
  Smile
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
  { icon: Users, label: 'Customers', href: '/admin/customers' },
  { icon: Box, label: 'Inventory', href: '/admin/inventory' },
  { icon: ShoppingBag, label: 'Orders', href: '/admin/orders' },
  { icon: DollarSign, label: 'Finance', href: '/admin/finance' },
  { icon: BarChart3, label: 'Analytics', href: '/admin/analytics' },
  { icon: Globe, label: 'Country Sales', href: '/admin/countries' },
  { icon: Briefcase, label: 'Employee', href: '/admin/employment' },
  { icon: Smile, label: 'CSAT', href: '/admin/csat' },
  { icon: FileText, label: 'Reports', href: '/admin/reports' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
];

import Image from 'next/image';

export const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.div 
      initial={false}
      animate={{ width: isCollapsed ? '80px' : '260px' }}
      className={cn(
        "h-screen sidebar-gradient text-white flex flex-col relative transition-all duration-300 ease-in-out shadow-2xl z-50",
        isCollapsed ? "items-center" : "items-start"
      )}
    >
      {/* Brand Header */}
      <div className={cn(
        "p-6 mb-8 flex items-center gap-3 w-full",
        isCollapsed ? "justify-center" : "justify-start"
      )}>
        <div className="w-10 h-10 bg-white backdrop-blur-md rounded-xl flex items-center justify-center border border-white/30 overflow-hidden">
          <Image 
            src="/logo.png" 
            alt="Perfume Logo" 
            width={40} 
            height={40} 
            className="object-cover"
          />
        </div>
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <span className="font-bold text-xl tracking-wider uppercase font-grifter">Perfume</span>
            <span className="text-[10px] text-white/60 tracking-widest uppercase">Luxury Global</span>
          </motion.div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 w-full px-3 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.label} href={item.href}>
              <div className={cn(
                "group flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200 cursor-pointer overflow-hidden relative",
                isActive 
                  ? "bg-primary/20 text-primary group font-bold" 
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              )}>
                {isActive && (
                  <motion.div 
                    layoutId="active-pill"
                    className="absolute left-0 w-1 h-6 bg-primary rounded-full"
                  />
                )}
                <item.icon className={cn("w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110", isActive && "text-primary")} />
                {!isCollapsed && (
                  <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm tracking-wide whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-12 bg-primary backdrop-blur-xl border border-primary/20 p-1.5 rounded-full text-white hover:scale-110 transition-all shadow-lg z-50"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* User Mini Profile */}
      <div className={cn(
        "p-6 border-t border-white/5 w-full flex items-center gap-3 bg-white/[0.02]",
        isCollapsed ? "justify-center" : "justify-start"
      )}>
        <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex-shrink-0" />
        {!isCollapsed && (
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-white/90">Admin Perfume</span>
            <span className="text-[10px] text-primary/60 font-bold uppercase tracking-widest">Super Admin</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
