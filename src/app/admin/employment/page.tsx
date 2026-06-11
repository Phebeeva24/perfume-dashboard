"use client";

import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  Mail, 
  Phone, 
  MoreVertical,
  Shield,
  Briefcase,
  Calendar,
  DollarSign
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const staff = [
  { id: 'ST-001', name: 'James Miller', role: 'Operations Manager', department: 'Logistics', status: 'Active', email: 'james.m@perfume.com', joinDate: 'Jan 12, 2024' },
  { id: 'ST-002', name: 'Sarah Wilson', role: 'Senior Fragrance Expert', department: 'Production', status: 'Active', email: 'sarah.w@perfume.com', joinDate: 'Feb 05, 2024' },
  { id: 'ST-003', name: 'Michael Chen', role: 'Finance Manager', department: 'Finance', status: 'On Leave', email: 'michael.c@perfume.com', joinDate: 'Nov 20, 2023' },
  { id: 'ST-004', name: 'Elena Gomez', role: 'Customer Support', department: 'Support', status: 'Active', email: 'elena.g@perfume.com', joinDate: 'March 11, 2024' },
];

export default function EmploymentPage() {
  return (
    <div className="flex-1 flex flex-col pb-8">
      <TopBar />
      
      <div className="px-8 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold font-grifter">Employment Management</h1>
            <p className="text-sm text-foreground/50">Manage your global team, roles, and permissions</p>
          </div>
          <button className="bg-primary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95">
            <UserPlus size={20} /> Add Team Member
          </button>
        </div>

        {/* Team Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Total Staff', value: '42', icon: Users, color: 'primary' },
            { label: 'Departments', value: '8', icon: Briefcase, color: 'primary' },
            { label: 'On Leave', value: '3', icon: Calendar, color: 'warning' },
            { label: 'Payroll Active', value: 'Yes', icon: DollarSign, color: 'success' },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-6 flex items-center gap-5">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center",
                stat.color === 'primary' && "bg-primary/10 text-primary",
                stat.color === 'warning' && "bg-warning/10 text-warning",
                stat.color === 'success' && "bg-success/10 text-success",
              )}>
                <stat.icon size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-wider">{stat.label}</span>
                <span className="text-2xl font-bold font-grifter">{stat.value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Staff Table */}
        <div className="glass-card overflow-hidden">
          <div className="p-6 border-b border-primary/5 flex justify-between items-center bg-white/30 backdrop-blur-md">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative max-w-sm w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30 w-4 h-4" />
                <input 
                  type="text" 
                  placeholder="Search by name, role or ID..." 
                  className="w-full bg-white/50 border border-primary/10 rounded-xl py-2.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-primary/10 hover:bg-white/50 transition-all text-xs font-bold">
                <Filter size={14} /> Filter Dept
              </button>
            </div>
          </div>
          
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-primary/5 bg-primary/2">
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Employee</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Role & Dept</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Status</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Join Date</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody>
              {staff.map((person, i) => (
                <tr key={i} className="group border-b border-primary/5 hover:bg-white/40 transition-all cursor-pointer">
                  <td className="p-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                        {person.name[0]}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold">{person.name}</span>
                        <span className="text-[10px] text-foreground/40 font-medium">{person.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">{person.role}</span>
                      <span className="text-[10px] text-foreground/40 font-medium uppercase tracking-tighter">{person.department}</span>
                    </div>
                  </td>
                  <td className="p-5">
                    <div className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit border",
                      person.status === 'Active' ? "bg-success/10 text-success border-success/10" : "bg-warning/10 text-warning border-warning/10",
                    )}>
                      {person.status}
                    </div>
                  </td>
                  <td className="p-5 text-sm text-foreground/60">{person.joinDate}</td>
                  <td className="p-5">
                    <div className="flex items-center gap-2">
                       <button className="p-2 hover:bg-primary/10 rounded-xl transition-all text-primary">
                        <Mail size={16} />
                      </button>
                      <button className="p-2 hover:bg-primary/10 rounded-xl transition-all text-foreground/40">
                        <Shield size={16} />
                      </button>
                      <button className="p-2 hover:bg-primary/10 rounded-xl transition-all">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-6 bg-primary/2 flex justify-between items-center border-t border-primary/5">
            <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Super Admin Level Access</span>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-white/50 rounded-xl text-xs font-bold border border-primary/10 hover:bg-white transition-all">Prev</button>
              <button className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold shadow-md shadow-primary/20">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
