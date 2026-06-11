"use client";

import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  FileText, 
  Download, 
  Search, 
  Filter, 
  Calendar, 
  Clock, 
  CheckCircle2,
  FileSpreadsheet,
  FileCode,
  FileType
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const reports = [
  { name: 'Monthly Financial Summary - May.pdf', type: 'PDF', size: '2.4 MB', date: 'June 01, 2026', status: 'Ready' },
  { name: 'Global Inventory Audit Q2.xlsx', type: 'Excel', size: '14.2 MB', date: 'May 28, 2026', status: 'Processing' },
  { name: 'Customer Segmentation Analysis.pdf', type: 'PDF', size: '5.1 MB', date: 'May 15, 2026', status: 'Ready' },
  { name: 'Supply Chain Performance Data.csv', type: 'CSV', size: '1.8 MB', date: 'May 10, 2026', status: 'Ready' },
  { name: 'Marketing ROI Analysis Q1.pdf', type: 'PDF', size: '3.9 MB', date: 'Apr 30, 2026', status: 'Archived' },
];

export default function ReportsPage() {
  return (
    <div className="flex-1 flex flex-col pb-8">
      <TopBar />
      
      <div className="px-8 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold font-grifter">Reports Center</h1>
            <p className="text-sm text-foreground/50">Access and generate enterprise-grade business reports</p>
          </div>
          <button className="bg-primary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:shadow-lg hover:shadow-primary/30 transition-all active:scale-95">
            <Calendar size={20} /> Schedule New Report
          </button>
        </div>

        {/* Report Generation Quick Tools */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Standard Financials', icon: FileText, desc: 'P&L, Revenue & Tax reports' },
            { title: 'Operations Audit', icon: FileSpreadsheet, desc: 'Inventory & Order metrics' },
            { title: 'Custom Intelligence', icon: FileCode, desc: 'Build your own data view' },
          ].map((tool, i) => (
            <div key={i} className="glass-card p-6 flex items-start gap-5 hover:bg-primary/5 transition-all cursor-pointer group">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                <tool.icon size={24} />
              </div>
              <div className="flex flex-col">
                <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{tool.title}</h3>
                <p className="text-xs text-foreground/40 font-medium">{tool.desc}</p>
                <button className="mt-3 text-[10px] font-bold text-primary uppercase tracking-widest flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Generate Now <Download size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Reports Archive Table */}
        <div className="glass-card flex flex-col">
          <div className="p-6 border-b border-primary/5 flex justify-between items-center bg-white/30 backdrop-blur-md">
            <h3 className="text-lg font-bold font-grifter">Recent Reports</h3>
            <div className="flex gap-4">
               <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/30 w-3.5 h-3.5" />
                <input 
                  type="text" 
                  placeholder="Find reports..." 
                  className="bg-white/50 border border-primary/10 rounded-xl py-1.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 text-xs w-64"
                />
              </div>
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-primary/10 hover:bg-white/50 transition-all text-[10px] font-bold uppercase tracking-widest">
                <Filter size={14} /> Filter
              </button>
            </div>
          </div>
          
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-primary/5 bg-primary/2">
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Report Name</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Format</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Size</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Date Generated</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Status</th>
                <th className="p-5 text-[10px] font-bold text-foreground/40 uppercase tracking-widest text-right">Download</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report, i) => (
                <tr key={i} className="group border-b border-primary/5 hover:bg-white/40 transition-all cursor-pointer">
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
                        <FileType size={16} />
                      </div>
                      <span className="text-sm font-bold text-foreground/80">{report.name}</span>
                    </div>
                  </td>
                  <td className="p-5">
                    <span className="text-xs font-bold text-foreground/40">{report.type}</span>
                  </td>
                  <td className="p-5">
                    <span className="text-xs font-bold text-foreground/40">{report.size}</span>
                  </td>
                  <td className="p-5">
                    <span className="text-xs font-bold text-foreground/40">{report.date}</span>
                  </td>
                  <td className="p-5">
                    <div className={cn(
                      "flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter border",
                      report.status === 'Ready' && "bg-success/5 text-success border-success/10",
                      report.status === 'Processing' && "bg-warning/5 text-warning border-warning/10",
                      report.status === 'Archived' && "bg-foreground/5 text-foreground/40 border-foreground/10",
                    )}>
                      {report.status === 'Ready' && <CheckCircle2 size={10} />}
                      {report.status === 'Processing' && <Clock size={10} className="animate-spin" />}
                      {report.status}
                    </div>
                  </td>
                  <td className="p-5 text-right">
                    <button className={cn(
                      "p-2 rounded-xl transition-all",
                      report.status === 'Ready' ? "text-primary hover:bg-primary/10" : "text-foreground/20 cursor-not-allowed"
                    )}>
                      <Download size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-6 bg-primary/2 text-center">
            <button className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] hover:tracking-[0.3em] transition-all">Load Archive History</button>
          </div>
        </div>
      </div>
    </div>
  );
}
