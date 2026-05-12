import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/utils/cn';

const StatCard = ({ title, value, icon, trend, color }) => {
  const colorMap = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100 shadow-blue-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100 shadow-emerald-100',
    rose: 'bg-rose-50 text-rose-600 border-rose-100 shadow-rose-100',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100 shadow-indigo-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100 shadow-amber-100',
    violet: 'bg-violet-50 text-violet-600 border-violet-100 shadow-violet-100',
    cyan: 'bg-cyan-50 text-cyan-600 border-cyan-100 shadow-cyan-100',
  };

  const isPositive = trend.startsWith('+');

  return (
    <Card className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div className={cn(
            "w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-transform group-hover:scale-110 duration-300 border shadow-md",
            colorMap[color]
          )}>
            {icon}
          </div>
          <div className={cn(
            "px-2.5 py-1 rounded-lg text-[10px] font-black tracking-widest uppercase",
            isPositive ? "bg-emerald-50 text-emerald-600" : trend === 'Stable' ? "bg-slate-100 text-slate-500" : "bg-rose-50 text-rose-600"
          )}>
            {trend}
          </div>
        </div>
        <h3 className="text-3xl font-black text-slate-900 mb-1 tracking-tight">{value}</h3>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{title}</p>
      </CardContent>
    </Card>
  );
};

export default StatCard;
