"use client";

import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  Settings, 
  User, 
  Lock, 
  Bell, 
  Globe, 
  ShieldCheck, 
  Cloud, 
  Database,
  ChevronRight,
  LogOut,
  AppWindow
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  return (
    <div className="flex-1 flex flex-col pb-8">
      <TopBar />
      
      <div className="px-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-grifter">System Settings</h1>
          <p className="text-sm text-foreground/50">Configure global dashboard preferences and enterprise security</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Settings Navigation */}
          <div className="glass-card p-4 h-fit flex flex-col gap-2">
            {[
              { label: 'Profile', icon: User, active: true },
              { label: 'Security', icon: Lock },
              { label: 'Notifications', icon: Bell },
              { label: 'Localization', icon: Globe },
              { label: 'Integrations', icon: AppWindow },
              { label: 'Backup & Storage', icon: Cloud },
              { label: 'System Logs', icon: Database },
            ].map((item, i) => (
              <button 
                key={i} 
                className={cn(
                  "flex items-center justify-between p-4 rounded-2xl transition-all group w-full",
                  item.active ? "bg-primary text-white shadow-xl shadow-primary/20" : "hover:bg-primary/5 text-foreground/60"
                )}
              >
                <div className="flex items-center gap-4">
                  <item.icon size={20} />
                  <span className="text-sm font-bold uppercase tracking-widest">{item.label}</span>
                </div>
                <ChevronRight size={16} className={cn(item.active ? "opacity-100" : "opacity-0 group-hover:opacity-100 transition-opacity")} />
              </button>
            ))}
            <div className="h-[1px] bg-primary/5 my-4 mx-4" />
            <button className="flex items-center gap-4 p-4 rounded-2xl text-error hover:bg-error/5 transition-all w-full">
              <LogOut size={20} />
              <span className="text-sm font-bold uppercase tracking-widest">Logout Session</span>
            </button>
          </div>

          {/* Settings Content Area */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-card p-8 flex flex-col gap-8">
              <h3 className="text-xl font-bold font-grifter flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <User size={24} />
                </div>
                Admin Profile
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Full Name</label>
                  <input type="text" defaultValue="Admin Perfume" className="bg-white/50 border border-primary/10 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm font-bold" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Email Address</label>
                  <input type="email" defaultValue="admin@perfume-global.com" className="bg-white/50 border border-primary/10 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm font-bold" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Primary Role</label>
                  <div className="bg-primary/5 border border-primary/20 rounded-xl py-3 px-4 text-primary text-sm font-bold">Super Admin (Root Access)</div>
                </div>
                 <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Account ID</label>
                  <div className="bg-foreground/5 border border-primary/10 rounded-xl py-3 px-4 text-foreground/40 text-sm font-mono uppercase">USR-AD-9281-GL</div>
                </div>
              </div>

              <div className="flex flex-col gap-4 pt-4 border-t border-primary/5">
                <div className="flex items-center justify-between p-4 bg-success/5 rounded-2xl border border-success/20">
                  <div className="flex items-center gap-4">
                    <ShieldCheck className="text-success" size={24} />
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">Multi-Factor Authentication</span>
                      <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Enhanced account security enabled</span>
                    </div>
                  </div>
                  <button className="text-xs font-bold text-success uppercase tracking-widest">Configure</button>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all">Save Profile Changes</button>
                <button className="px-8 py-4 bg-white border-2 border-primary/10 rounded-2xl text-primary font-bold text-sm hover:bg-primary/5 transition-all">Cancel</button>
              </div>
            </div>

            <div className="glass-card p-8 flex items-center justify-between border-primary/10">
               <div className="flex flex-col">
                  <h3 className="text-lg font-bold font-grifter">Operational Maintenance</h3>
                  <p className="text-xs text-foreground/40 font-medium">Last automated backup performed 2 hours ago.</p>
               </div>
               <button className="px-6 py-3 bg-white border-2 border-primary/10 rounded-xl text-primary font-bold text-xs uppercase tracking-widest hover:bg-primary/5 transition-all">Run Manual Backup</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
