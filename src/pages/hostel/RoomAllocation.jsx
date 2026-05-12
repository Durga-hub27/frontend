import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bed, User, Info, Search, Filter } from 'lucide-react';
import { cn } from "@/utils/cn";

const rooms = [
  { id: '101', type: 'Double Shared', floor: '1st', status: 'Occupied', students: ['John Doe', 'Sam Wilson'] },
  { id: '102', type: 'Single Premium', floor: '1st', status: 'Vacant', students: [] },
  { id: '103', type: 'Double Shared', floor: '1st', status: 'Occupied', students: ['Mike Ross'] },
  { id: '104', type: 'Triple Shared', floor: '1st', status: 'Maintenance', students: [] },
  { id: '105', type: 'Double Shared', floor: '1st', status: 'Occupied', students: ['Sarah J.', 'Emma W.'] },
  { id: '106', type: 'Single Premium', floor: '1st', status: 'Vacant', students: [] },
];

const RoomAllocation = () => {
  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Room Allocation</h1>
          <p className="text-slate-500 font-medium">Map students to available hostel rooms.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center bg-white px-4 py-2 rounded-2xl border border-slate-200">
            <Search size={18} className="text-slate-400 mr-2" />
            <input type="text" placeholder="Find room..." className="bg-transparent border-none focus:outline-none text-sm w-48 font-semibold" />
          </div>
          <Button className="rounded-2xl gap-2 shadow-lg shadow-blue-200">
            <Filter size={18} /> Filters
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <Card key={room.id} className={cn(
            "border-none shadow-xl hover:shadow-2xl transition-all cursor-pointer group relative overflow-hidden",
            room.status === 'Maintenance' ? 'opacity-70' : ''
          )}>
            <div className={cn(
              "absolute top-0 left-0 w-1.5 h-full",
              room.status === 'Occupied' ? 'bg-blue-600' : 
              room.status === 'Vacant' ? 'bg-emerald-500' : 'bg-rose-500'
            )}></div>
            <CardContent className="p-8">
               <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900">Room {room.id}</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{room.type} • {room.floor} Floor</p>
                  </div>
                  <Badge variant={
                    room.status === 'Occupied' ? 'default' : 
                    room.status === 'Vacant' ? 'success' : 'destructive'
                  }>
                    {room.status}
                  </Badge>
               </div>

               <div className="space-y-4">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Occupants</p>
                  {room.students.length > 0 ? (
                    <div className="space-y-3">
                      {room.students.map((student, j) => (
                        <div key={j} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl group-hover:bg-blue-50 transition-colors">
                           <div className="flex items-center gap-3">
                              <User size={16} className="text-blue-600" />
                              <span className="text-sm font-bold text-slate-700">{student}</span>
                           </div>
                           <Button variant="ghost" size="icon" className="h-6 w-6"><Info size={14} /></Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-8 border-2 border-dashed border-slate-100 rounded-2xl flex flex-col items-center justify-center text-slate-300">
                      <Bed size={24} className="mb-2" />
                      <span className="text-xs font-bold">No occupants</span>
                    </div>
                  )}
               </div>

               <div className="mt-8 pt-6 border-t border-slate-50">
                  <Button className="w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800">
                    {room.status === 'Vacant' ? 'Allocate Now' : 'View Details'}
                  </Button>
               </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default RoomAllocation;
