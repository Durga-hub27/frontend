import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bus, MapPin, Users, Shield, Navigation, Settings, Plus } from 'lucide-react';
import { cn } from "@/utils/cn";
import AddRoute from "./AddRoute";
import LiveRouteMap from "./LiveRouteMap";

const transportStats = [
  { title: 'Total Buses', value: '32', icon: <Bus />, color: 'blue' },
  { title: 'Active Routes', value: '18', icon: <MapPin />, color: 'emerald' },
  { title: 'Registered Students', value: '1,450', icon: <Users />, color: 'amber' },
];

const routesSummary = [
  { name: 'Route 1: City Center', status: 'On Time', occupancy: 85, color: 'bg-emerald-500' },
  { name: 'Route 2: North Square', status: 'Delayed (10m)', occupancy: 92, color: 'bg-rose-500' },
  { name: 'Route 3: South Campus', status: 'On Time', occupancy: 45, color: 'bg-blue-500' },
];

const TransportDashboard = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Transport Services</h1>
          <p className="text-slate-500 font-medium">Monitor fleet status and student transit routes.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 rounded-2xl">
            Live Track
          </Button>
          <Button className="gap-2 shadow-lg shadow-blue-200">
            <Plus size={18} /> Add New Route
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {transportStats.map((stat, i) => (
          <Card key={i} className="border-none shadow-xl group overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform"></div>
             <CardContent className="p-8 relative">
               <div className="w-14 h-14 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center text-2xl border border-slate-100 mb-6">
                 {stat.icon}
               </div>
               <h3 className="text-4xl font-black text-slate-900 mb-1">{stat.value}</h3>
               <p className="text-sm font-black text-slate-400 uppercase tracking-widest">{stat.title}</p>
             </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <Card className="xl:col-span-2 border-none shadow-xl">
          <CardHeader className="border-b border-slate-50 pb-6">
            <CardTitle>Active Bus Routes</CardTitle>
          </CardHeader>
          <CardContent className="p-0 divide-y divide-slate-50">
            {routesSummary.map((route, i) => (
              <div key={i} className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-slate-50/50 transition-colors">
                <div className="space-y-1">
                  <h4 className="text-lg font-black text-slate-900">{route.name}</h4>
                  <p className="text-xs font-bold text-slate-400 flex items-center gap-2 uppercase tracking-widest">
                    <Navigation size={12} className="text-blue-500" />
                    Status: <span className={route.status === 'On Time' ? 'text-emerald-600' : 'text-rose-600'}>{route.status}</span>
                  </p>
                </div>
                <div className="w-full md:w-64 space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <span>Occupancy</span>
                    <span>{route.occupancy}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div className={cn("h-full rounded-full", route.color)} style={{ width: `${route.occupancy}%` }}></div>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="text-slate-300 hidden md:flex"><Settings size={18} /></Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl bg-slate-900 text-white">
          <CardHeader className="border-b border-white/10 pb-6">
            <CardTitle className="text-white">Quick Transport Allocation</CardTitle>
          </CardHeader>
          <CardContent className="pt-8 space-y-6">
            <div className="flex items-center gap-4 p-4 rounded-[1.5rem] bg-white/5 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-xl">🚌</div>
              <div>
                <p className="text-sm font-black">Scan Student Card</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">To allocate bus seat</p>
              </div>
            </div>
            <div className="space-y-4">
              <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Recent Allotments</p>
              {[1, 2, 3].map(i => (
                <div key={i} className="flex justify-between items-center text-sm font-bold">
                  <span className="text-slate-300">STU-102{i}</span>
                  <span className="text-slate-500">Route {i}</span>
                </div>
              ))}
            </div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700 py-6 rounded-2xl font-black mt-4">
              Open Scanner
            </Button>
          </CardContent>
        </Card>
      </div>
    <AddRoute />
    <LiveRouteMap />
  </div>
);
};

export default TransportDashboard;
