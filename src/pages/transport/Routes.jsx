import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Map, MapPin, Bus, Clock, MoreHorizontal, Navigation, Plus } from 'lucide-react';

const routes = [
  { id: 'RT-01', name: 'Downtown Express', start: 'Main Campus', end: 'City Square', stops: 8, time: '45 mins', status: 'Active' },
  { id: 'RT-02', name: 'North Suburbs', start: 'Main Campus', end: 'Green Valley', stops: 12, time: '60 mins', status: 'Active' },
  { id: 'RT-03', name: 'Railway Special', start: 'Central Station', end: 'Main Campus', stops: 5, time: '30 mins', status: 'Inactive' },
  { id: 'RT-04', name: 'West Ridge', start: 'Main Campus', end: 'Sky Tower', stops: 10, time: '50 mins', status: 'Active' },
];

const Routes = () => {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Bus Routes</h1>
          <p className="text-slate-500 font-medium">Manage all shuttle routes and pickup points.</p>
        </div>
        <Button className="gap-2 shadow-lg shadow-blue-200">
          <Plus size={18} /> New Route
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {routes.map((route) => (
          <Card key={route.id} className="border-none shadow-xl hover:shadow-2xl transition-all group">
            <CardContent className="p-8">
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black">
                    <Map size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900">{route.name}</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{route.id}</p>
                  </div>
                </div>
                <Badge variant={route.status === 'Active' ? 'success' : 'outline'}>{route.status}</Badge>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 relative">
                  <div className="flex flex-col items-center gap-1 h-12">
                     <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                     <div className="w-0.5 h-full bg-slate-100"></div>
                     <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                  </div>
                  <div className="space-y-4">
                     <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Start Point</p>
                        <p className="text-sm font-bold text-slate-700">{route.start}</p>
                     </div>
                     <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">End Point</p>
                        <p className="text-sm font-bold text-slate-700">{route.end}</p>
                     </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
                  <div className="flex items-center gap-3">
                    <Navigation size={16} className="text-slate-400" />
                    <span className="text-sm font-bold text-slate-600">{route.stops} Stops</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock size={16} className="text-slate-400" />
                    <span className="text-sm font-bold text-slate-600">{route.time}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-3">
                <Button className="flex-1 rounded-xl bg-slate-900 text-white hover:bg-slate-800">Edit Route</Button>
                <Button variant="outline" className="rounded-xl px-3"><MoreHorizontal size={18} /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Routes;
