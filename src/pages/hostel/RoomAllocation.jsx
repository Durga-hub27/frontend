import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bed, User, Info, Search, Filter, Loader2, X, Plus } from 'lucide-react';
import { cn } from "@/utils/cn";
import axios from 'axios';
import { getApiUrl } from '@/api/config';

const RoomAllocation = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [studentName, setStudentName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchRooms = async () => {
    try {
      const response = await axios.get(getApiUrl('/api/hostel/rooms'));
      setRooms(response.data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleAllocate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post(getApiUrl('/api/hostel/allocate'), {
        roomId: selectedRoom.roomId,
        studentName
      });
      alert('Room allocated successfully!');
      setIsModalOpen(false);
      setStudentName('');
      fetchRooms(); // Refresh rooms
    } catch (error) {
      console.error('Error allocating room:', error);
      alert(error.response?.data?.message || 'Failed to allocate room.');
    } finally {
      setSubmitting(false);
    }
  };

  const openAllocationModal = (room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  if (loading) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
        <p className="text-slate-400 font-black uppercase tracking-widest text-xs">Loading Hostel Data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500 relative">
      {/* Allocation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <Card className="w-full max-w-md border-none shadow-2xl animate-in zoom-in-95 duration-200">
            <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 pb-6">
              <CardTitle>Allocate Room {selectedRoom?.roomId}</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)} className="rounded-full">
                <X size={20} />
              </Button>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={handleAllocate} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Student Name</label>
                  <div className="relative">
                    <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      required 
                      type="text" 
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Enter student name" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" 
                    />
                  </div>
                </div>

                <div className="pt-6 flex gap-3">
                  <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="flex-1 h-12 rounded-2xl">Cancel</Button>
                  <Button type="submit" disabled={submitting} className="flex-1 h-12 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200">
                    {submitting ? <Loader2 className="animate-spin mr-2" size={18} /> : null}
                    Allocate Room
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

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
          <Button className="rounded-2xl gap-2 shadow-lg shadow-blue-200" variant="outline">
            <Filter size={18} /> Filters
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <Card key={room._id} className={cn(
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
                    <h3 className="text-2xl font-black text-slate-900">Room {room.roomId}</h3>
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
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Occupants ({room.students.length}/{room.capacity})</p>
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
                  <Button 
                    disabled={room.status === 'Maintenance' || room.students.length >= room.capacity}
                    onClick={() => openAllocationModal(room)}
                    className="w-full rounded-xl bg-slate-900 text-white hover:bg-slate-800 disabled:bg-slate-200"
                  >
                    {room.students.length < room.capacity ? 'Allocate Now' : 'Room Full'}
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
