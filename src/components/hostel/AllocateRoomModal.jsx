import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, User, Loader2, Home } from 'lucide-react';
import { fetchRooms, allocateRoom } from '@/api/hostelApi';

const AllocateRoomModal = ({ isOpen, onClose, onSuccess }) => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const [form, setForm] = useState({
    roomId: '',
    studentName: ''
  });

  useEffect(() => {
    if (isOpen) {
      loadRooms();
    }
  }, [isOpen]);

  const loadRooms = async () => {
    setLoading(true);
    try {
      const data = await fetchRooms();
      // Only show rooms that have space available (not full and not under maintenance)
      const availableRooms = data.filter(r => r.status !== 'Maintenance' && r.students.length < r.capacity);
      setRooms(availableRooms);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.roomId || !form.studentName) return;
    
    setSubmitting(true);
    try {
      await allocateRoom(form);
      alert('Room allocated successfully!');
      setForm({ roomId: '', studentName: '' });
      if (onSuccess) onSuccess();
      onClose();
    } catch (error) {
      console.error('Error allocating room:', error);
      alert(error.message || 'Failed to allocate room.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-none shadow-2xl animate-in zoom-in-95 duration-200">
        <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 pb-6">
          <CardTitle>Quick Allocation</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
            <X size={20} />
          </Button>
        </CardHeader>
        <CardContent className="pt-8">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-8">
              <Loader2 className="animate-spin text-blue-600 mb-4" size={32} />
              <p className="text-slate-400 font-black uppercase tracking-widest text-xs">Loading Rooms...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Select Room</label>
                <div className="relative">
                  <Home size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select 
                    name="roomId"
                    value={form.roomId}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all appearance-none"
                  >
                    <option value="" disabled>Choose an available room</option>
                    {rooms.map((r) => (
                      <option key={r.roomId} value={r.roomId}>
                        Room {r.roomId} ({r.students.length}/{r.capacity} filled) - {r.type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Student Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    required 
                    name="studentName"
                    type="text" 
                    value={form.studentName}
                    onChange={handleChange}
                    placeholder="Enter student name" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" 
                  />
                </div>
              </div>

              <div className="pt-6 flex gap-3">
                <Button type="button" variant="outline" onClick={onClose} className="flex-1 h-12 rounded-2xl">Cancel</Button>
                <Button type="submit" disabled={submitting || rooms.length === 0} className="flex-1 h-12 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200">
                  {submitting ? <Loader2 className="animate-spin mr-2" size={18} /> : null}
                  Allocate Room
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AllocateRoomModal;
