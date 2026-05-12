import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Download, ExternalLink, CreditCard } from 'lucide-react';

const studentFees = [
  { id: 'STU-101', name: 'John Doe', course: 'B.Tech CSE', total: '$12,000', paid: '$12,000', pending: '$0', status: 'Paid' },
  { id: 'STU-102', name: 'Alice Smith', course: 'M.B.A', total: '$15,500', paid: '$10,000', pending: '$5,500', status: 'Pending' },
  { id: 'STU-103', name: 'Bob Johnson', course: 'B.Com', total: '$8,000', paid: '$2,000', pending: '$6,000', status: 'Overdue' },
  { id: 'STU-104', name: 'Emma Brown', course: 'B.Arch', total: '$18,000', paid: '$18,000', pending: '$0', status: 'Paid' },
  { id: 'STU-105', name: 'Chris Evans', course: 'B.Tech IT', total: '$12,000', paid: '$6,000', pending: '$6,000', status: 'Pending' },
];

const StudentFees = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Student Fee Records</h1>
          <p className="text-slate-500 font-medium">Detailed view of all student financial standings.</p>
        </div>
        <Button className="gap-2 shadow-lg shadow-blue-200">
          <Download size={18} /> Bulk Invoice
        </Button>
      </div>

      <Card className="border-none shadow-xl overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row justify-between gap-4 bg-slate-50/30">
          <div className="flex items-center bg-white px-4 py-2 rounded-2xl border border-slate-200 w-full md:w-96">
            <Search size={18} className="text-slate-400 mr-2" />
            <input type="text" placeholder="Search by name or student ID..." className="bg-transparent border-none focus:outline-none text-sm w-full font-semibold" />
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2 rounded-2xl bg-white">
              <Filter size={18} /> Filter by Year
            </Button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Student ID</th>
                <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Student Name</th>
                <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Total Amount</th>
                <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Paid</th>
                <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Pending</th>
                <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {studentFees.map((fee, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5 font-bold text-slate-900">{fee.id}</td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900">{fee.name}</span>
                      <span className="text-[10px] font-bold text-slate-400">{fee.course}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 font-black text-slate-900">{fee.total}</td>
                  <td className="px-8 py-5 font-bold text-emerald-600">{fee.paid}</td>
                  <td className="px-8 py-5 font-bold text-rose-500">{fee.pending}</td>
                  <td className="px-8 py-5">
                    <Badge variant={
                      fee.status === 'Paid' ? 'success' : 
                      fee.status === 'Pending' ? 'warning' : 'destructive'
                    }>
                      {fee.status}
                    </Badge>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end gap-2">
                       <Button variant="ghost" size="icon" className="h-9 w-9 text-blue-600 bg-blue-50 rounded-xl"><ExternalLink size={16} /></Button>
                       <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-400 rounded-xl"><Download size={16} /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default StudentFees;
