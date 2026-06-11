"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend: number;
  label: string;
  color?: "primary" | "success" | "warning" | "error";
}

export const KPICard = ({ title, value, icon: Icon, trend, label, color = "primary" }: KPICardProps) => {
  const isPositive = trend > 0;

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-card p-6 flex flex-col gap-4 min-w-[240px] grow"
    >
      <div className="flex justify-between items-start">
        <div className={cn(
          "p-3 rounded-2xl",
          color === "primary" && "bg-primary/10 text-primary border border-primary/20",
          color === "success" && "bg-success/10 text-success border border-success/20",
          color === "warning" && "bg-warning/10 text-warning border border-warning/20",
          color === "error" && "bg-error/10 text-error border border-error/20"
        )}>
          <Icon className="w-6 h-6" />
        </div>
        <div className={cn(
          "flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider",
          isPositive ? "bg-success/10 text-success" : "bg-error/10 text-error"
        )}>
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {Math.abs(trend)}%
        </div>
      </div>

      <div className="flex flex-col">
        <span className="text-foreground/50 text-xs font-semibold uppercase tracking-widest">{title}</span>
        <h3 className="text-3xl font-bold font-grifter mt-1 tracking-tight text-foreground">{value}</h3>
      </div>

      <div className="flex items-center gap-2 mt-2">
        <div className="w-full h-1 bg-foreground/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "70%" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className={cn(
              "h-full rounded-full",
              color === "primary" && "bg-primary",
              color === "success" && "bg-success",
              color === "warning" && "bg-warning",
              color === "error" && "bg-error"
            )}
          />
        </div>
        <span className="text-[10px] text-foreground/40 font-bold whitespace-nowrap uppercase">{label}</span>
      </div>
    </motion.div>
  );
};
