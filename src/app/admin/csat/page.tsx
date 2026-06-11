"use client";

import React from 'react';
import { TopBar } from '@/components/TopBar';
import { 
  Smile, 
  Frown, 
  Meh, 
  MessageSquare, 
  Star,
  Users,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Mon', score: 4.2 },
  { name: 'Tue', score: 4.5 },
  { name: 'Wed', score: 4.3 },
  { name: 'Thu', score: 4.8 },
  { name: 'Fri', score: 4.6 },
  { name: 'Sat', score: 4.9 },
  { name: 'Sun', score: 4.7 },
];

const reviews = [
  { name: 'Aarav Sharma', rating: 5, comment: 'Exceptional quality of customized perfumes. The fragrance is long-lasting!', status: 'Positive' },
  { name: 'Priya Patel', rating: 4, comment: 'Love the scented candles. Packaging was beautiful.', status: 'Positive' },
  { name: 'Vikram Singh', rating: 3, comment: 'The shipping took a bit longer than expected, but the product is good.', status: 'Neutral' },
  { name: 'Ananya Iyer', rating: 5, comment: 'Best customer service ever. Highly recommend!', status: 'Positive' },
];

export default function CSATPage() {
  return (
    <div className="flex-1 flex flex-col pb-8">
      <TopBar />
      
      <div className="px-8 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold font-grifter">Customer Satisfaction (CSAT)</h1>
            <p className="text-sm text-foreground/50">Real-time feedback and sentiment analysis from your global customers</p>
          </div>
        </div>

        {/* Sentiment Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="glass-card p-6 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Average Score</span>
              <Smile className="text-success" size={20} />
            </div>
            <div className="flex items-end gap-2">
              <h2 className="text-4xl font-bold font-grifter">4.7</h2>
              <span className="text-sm font-bold text-success pb-1">/ 5.0</span>
            </div>
            <p className="text-[10px] text-foreground/30 font-medium">Combined rating from 1,240 reviews</p>
          </div>

          <div className="glass-card p-6 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Net Promoter Score</span>
              <TrendingUp className="text-primary" size={20} />
            </div>
            <h2 className="text-4xl font-bold font-grifter">72</h2>
            <p className="text-[10px] text-foreground/30 font-medium">Excellent category (&gt;70)</p>
          </div>

          <div className="glass-card p-6 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Positive Sentiment</span>
              <Smile className="text-success" size={20} />
            </div>
            <h2 className="text-4xl font-bold font-grifter text-success">89%</h2>
            <p className="text-[10px] text-foreground/30 font-medium">+3% increase this week</p>
          </div>

          <div className="glass-card p-6 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Response Rate</span>
              <MessageSquare className="text-warning" size={20} />
            </div>
            <h2 className="text-4xl font-bold font-grifter text-warning">94%</h2>
            <p className="text-[10px] text-foreground/30 font-medium">Average response time: 2h 45m</p>
          </div>
        </div>

        {/* Satisfaction Trend */}
        <div className="glass-card p-8 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold font-grifter">Satisfaction Trend</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-wider">Weekly</button>
              <button className="px-3 py-1 text-foreground/40 text-[10px] font-bold rounded-full uppercase tracking-wider">Monthly</button>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4B9B0" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D4B9B0" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5D9F2" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#1C1917', opacity: 0.5 }} />
                <YAxis hide domain={[0, 5]} />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: '1px solid rgba(212, 185, 176, 0.2)', 
                    boxShadow: '0 8px 32px 0 rgba(212, 185, 176, 0.1)',
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(8px)'
                  }}
                />
                <Area type="monotone" dataKey="score" stroke="#D4B9B0" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Feedback */}
        <div className="glass-card p-8">
          <h3 className="text-xl font-bold font-grifter mb-6">Recent Customer Feedback</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review, i) => (
              <div key={i} className="p-6 bg-white/40 rounded-3xl border border-primary/5 space-y-4 hover:shadow-lg transition-all cursor-pointer">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                      {review.name[0]}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold">{review.name}</h4>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} size={10} className={cn(j < review.rating ? "fill-warning text-warning" : "text-foreground/10")} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className={cn(
                    "px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest border",
                    review.status === 'Positive' ? "bg-success/10 text-success border-success/10" : "bg-warning/10 text-warning border-warning/10"
                  )}>
                    {review.status}
                  </div>
                </div>
                <p className="text-xs text-foreground/70 italic leading-relaxed">"{review.comment}"</p>
                <button className="text-[10px] font-bold uppercase tracking-widest text-primary border-b border-primary/20 pb-0.5">Reply to Customer</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
