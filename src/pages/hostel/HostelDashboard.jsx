import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home, UserCheck, AlertTriangle, Key, ArrowUpRight, Bed, Plus } from 'lucide-react';
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/utils/cn";
import AllocateRoomModal from '@/components/hostel/AllocateRoomModal';

const hostelStats = [
  { title: 'Total Capacity', value: '1,200', icon: <Home />, color: 'blue' },
  { title: 'Currently Occupied', value: '1,024', icon: <UserCheck />, color: 'emerald' },
  { title: 'Vacant Rooms', value: '176', icon: <Key />, color: 'amber' },
];

const blocks = [
  { name: 'Block A (Boys)', occupancy: 95, color: 'bg-blue-500' },
  { name: 'Block B (Boys)', occupancy: 82, color: 'bg-indigo-500' },
  { name: 'Block C (Girls)', occupancy: 88, color: 'bg-emerald-500' },
  { name: 'Block D (Girls)', occupancy: 74, color: 'bg-violet-500' },
];

const HostelDashboard = () => {
  const [isAllocateModalOpen, setIsAllocateModalOpen] = useState(false);
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Hostel Management</h1>
          <p className="text-slate-500 font-medium">Manage student accommodation and facilities.</p>
        </div>
        <Button onClick={() => setIsAllocateModalOpen(true)} className="gap-2 shadow-lg shadow-blue-200">
          <Plus size={18} /> Allocate Room
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {hostelStats.map((stat, i) => (
          <Card key={i} className="border-none shadow-xl">
            <CardContent className="p-8">
               <div className="flex justify-between items-center mb-6">
                 <div className="w-14 h-14 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center text-2xl border border-slate-100">
                   {stat.icon}
                 </div>
                 <Badge variant="success" className="h-fit">On Track</Badge>
               </div>
               <h3 className="text-4xl font-black text-slate-900 mb-1">{stat.value}</h3>
               <p className="text-sm font-black text-slate-400 uppercase tracking-widest">{stat.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <Card className="border-none shadow-xl">
          <CardHeader className="border-b border-slate-50 pb-6">
            <CardTitle>Block-wise Occupancy</CardTitle>
          </CardHeader>
          <CardContent className="pt-8 space-y-8">
            {blocks.map((block, i) => (
              <div key={i} className="space-y-3">
                <div className="flex justify-between items-end">
                  <h4 className="font-bold text-slate-700">{block.name}</h4>
                  <span className="text-sm font-black text-blue-600">{block.occupancy}%</span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full transition-all duration-1000", block.color)} style={{ width: `${block.occupancy}%` }}></div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl">
          <CardHeader className="border-b border-slate-50 pb-6 flex flex-row items-center justify-between">
            <CardTitle>Recent Complaints</CardTitle>
            <Button variant="ghost" size="sm" className="text-blue-600 font-bold">View All</Button>
          </CardHeader>
          <CardContent className="p-0 divide-y divide-slate-50">
            {[
              { room: '204-A', student: 'Amit S.', issue: 'Leaking tap in washroom', priority: 'High' },
              { room: '112-C', student: 'Priya R.', issue: 'Fan not working', priority: 'Medium' },
              { room: '305-B', student: 'Rahul K.', issue: 'WiFi connectivity issues', priority: 'Low' },
            ].map((complaint, i) => (
              <div key={i} className="p-6 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
                    <AlertTriangle size={18} className={complaint.priority === 'High' ? 'text-rose-500' : 'text-amber-500'} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-900">{complaint.issue}</p>
                    <p className="text-xs font-bold text-slate-400">Room {complaint.room} • {complaint.student}</p>
                  </div>
                </div>
                <Badge variant={complaint.priority === 'High' ? 'destructive' : 'warning'}>{complaint.priority}</Badge>
              </div>
            ))}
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

export default HostelDashboard;
