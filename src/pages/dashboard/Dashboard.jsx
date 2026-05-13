import React, { useState } from 'react';
import StatCard from '@/components/dashboard/StatCard';
import AllocateRoomModal from '@/components/hostel/AllocateRoomModal';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { 
  dashboardStats, 
  admissionData, 
  feeCollectionData, 
  recentActivities,
  announcements
} from '@/data/dummyData';
import { Plus, Download, Filter, ArrowRight, Calendar, Info } from 'lucide-react';

const Dashboard = () => {
  const [isAllocateModalOpen, setIsAllocateModalOpen] = useState(false);
  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Campus Overview</h1>
          <p className="text-slate-500 font-medium flex items-center gap-2">
            <Calendar size={16} /> Tuesday, 12th May 2026
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="gap-2">
            <Download size={18} /> Export Data
          </Button>
          <Button className="gap-2 shadow-lg shadow-blue-200">
            <Plus size={18} /> New Admission
          </Button>
          <Button onClick={() => setIsAllocateModalOpen(true)} className="gap-2 shadow-lg shadow-emerald-200 bg-emerald-600 hover:bg-emerald-700">
            <Plus size={18} /> Allocate Room
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {dashboardStats.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Admission Chart */}
        <Card className="xl:col-span-2 border-none shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 pb-6">
            <div>
              <CardTitle>Admission Statistics</CardTitle>
              <p className="text-sm text-slate-500 font-medium">Monthly student enrollment trends</p>
            </div>
            <select className="bg-slate-50 border-none text-xs font-bold rounded-lg px-3 py-2 outline-none">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </CardHeader>
          <CardContent className="pt-8">
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={admissionData}>
                  <defs>
                    <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4361ee" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#4361ee" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fontWeight: 600, fill: '#94a3b8' }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fontWeight: 600, fill: '#94a3b8' }}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="students" 
                    stroke="#4361ee" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#colorStudents)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Fee Collection Chart */}
        <Card className="border-none shadow-xl">
          <CardHeader className="border-b border-slate-50 pb-6">
            <CardTitle>Fee Summary</CardTitle>
            <p className="text-sm text-slate-500 font-medium">Distribution of fee payments</p>
          </CardHeader>
          <CardContent className="pt-10 flex flex-col items-center">
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={feeCollectionData}
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {feeCollectionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-4 w-full mt-8">
              {feeCollectionData.map((item, i) => (
                <div key={i} className="text-center">
                  <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{item.name}</div>
                  <div className="text-sm font-black" style={{ color: item.color }}>{((item.value / 105000) * 100).toFixed(0)}%</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Recent Activities */}
        <Card className="xl:col-span-2 border-none shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 pb-6">
            <CardTitle>Recent Activities</CardTitle>
            <Button variant="ghost" className="text-blue-600 font-black text-xs gap-2">
              View All Logs <ArrowRight size={14} />
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-50">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="p-6 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-lg">
                      {activity.type === 'Admission' ? '🆕' : activity.type === 'Fee' ? '💳' : '🏨'}
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900">{activity.description}</p>
                      <p className="text-xs font-bold text-slate-400 mt-0.5">By {activity.user} • {activity.time}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="text-slate-300">
                    <Info size={18} />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Announcements */}
        <Card className="border-none shadow-xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white">
          <CardHeader className="border-b border-white/10 pb-6">
            <CardTitle className="text-white">Campus Announcements</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              {announcements.map((ann) => (
                <div key={ann.id} className="group cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-blue-400 px-2 py-0.5 bg-blue-400/10 rounded-md border border-blue-400/20">
                      {ann.tag}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">{ann.date}</span>
                  </div>
                  <h4 className="font-bold text-slate-100 group-hover:text-blue-300 transition-colors line-clamp-1">{ann.title}</h4>
                </div>
              ))}
            </div>
            <div className="mt-10 p-6 rounded-[2rem] bg-white/5 border border-white/10 relative overflow-hidden">
               <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-600/20 rounded-full blur-2xl"></div>
               <p className="text-xs font-bold text-slate-400 mb-2">Quick Action</p>
               <p className="text-sm font-black mb-4">Post new announcement to portal</p>
               <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 font-black rounded-xl">Create Post</Button>
            </div>
          </CardContent>
        </Card>
      </div>
      <AllocateRoomModal 
        isOpen={isAllocateModalOpen} 
        onClose={() => setIsAllocateModalOpen(false)} 
        onSuccess={() => { /* optionally refresh data */ }}
      />
    </div>
  );
};

export default Dashboard;
