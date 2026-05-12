import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Download, DollarSign, Clock, CheckCircle2 } from 'lucide-react';

const payrolls = [
  { id: 'PAY-001', name: 'Dr. Rajesh Kumar', position: 'Principal', salary: '$5,200', status: 'Paid', date: 'June 01, 2026' },
  { id: 'PAY-002', name: 'Ms. Anjali Sharma', position: 'Asst. Professor', salary: '$3,800', status: 'Paid', date: 'June 01, 2026' },
  { id: 'PAY-003', name: 'Mr. David Miller', position: 'IT Manager', salary: '$4,100', status: 'Pending', date: '-' },
  { id: 'PAY-004', name: 'Dr. Sophia Loren', position: 'HOD Science', salary: '$4,500', status: 'Paid', date: 'June 01, 2026' },
  { id: 'PAY-005', name: 'Mr. Robert Brown', position: 'Librarian', salary: '$2,500', status: 'Under Review', date: '-' },
];

const Payroll = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Payroll Management</h1>
          <p className="text-slate-500 font-medium">Process salaries, bonuses, and tax deductions.</p>
        </div>
        <Button className="gap-2 shadow-lg shadow-blue-200">
          <DollarSign size={18} /> Process Monthly Payroll
        </Button>
      </div>

      <Card className="border-none shadow-xl overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row justify-between gap-4 bg-slate-50/30">
          <div className="flex items-center bg-white px-4 py-2 rounded-2xl border border-slate-200 w-full md:w-96">
            <Search size={18} className="text-slate-400 mr-2" />
            <input type="text" placeholder="Search by name or ID..." className="bg-transparent border-none focus:outline-none text-sm w-full font-semibold" />
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2 rounded-2xl">
              <Download size={18} /> Download Slips
            </Button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Employee ID</th>
                <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Name & Position</th>
                <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Net Salary</th>
                <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Payment Date</th>
                <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {payrolls.map((pay, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5 font-bold text-slate-900">{pay.id}</td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900">{pay.name}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{pay.position}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 font-black text-slate-900">{pay.salary}</td>
                  <td className="px-8 py-5 font-bold text-slate-500">{pay.date}</td>
                  <td className="px-8 py-5">
                    <Badge variant={
                      pay.status === 'Paid' ? 'success' : 
                      pay.status === 'Pending' ? 'warning' : 'default'
                    }>
                      {pay.status}
                    </Badge>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <Button variant="ghost" className="text-blue-600 font-bold text-xs gap-2">
                       <Download size={14} /> Slip
                    </Button>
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

export default Payroll;
