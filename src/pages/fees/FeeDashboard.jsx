import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { CreditCard, TrendingUp, AlertCircle, CheckCircle2, Clock, DollarSign, Plus, Loader2, X, User, Calendar } from 'lucide-react';
import axios from 'axios';
import { getApiUrl } from '@/api/config';
import { cn } from '@/utils/cn';

const FeeDashboard = () => {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  // Payment Form State
  const [paymentForm, setPaymentForm] = useState({
    studentId: '',
    studentName: '',
    amount: '',
    type: 'Tuition',
    dueDate: new Date().toISOString().split('T')[0],
    status: 'Paid'
  });

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      const response = await axios.get(getApiUrl('/api/fees/report/refresh'));
      setReportData(response.data);
    } catch (error) {
      console.error('Error fetching financial report:', error);
    } finally {
      setLoading(false);
    }
  };



  const handleInputChange = (e) => {
    setPaymentForm({ ...paymentForm, [e.target.name]: e.target.value });
  };

  const handleSubmitPayment = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post(getApiUrl('/api/fees'), paymentForm);
      alert('Payment added successfully!');
      setIsModalOpen(false);
      fetchReport(); // Refresh stats
      setPaymentForm({
        studentId: '',
        studentName: '',
        amount: '',
        type: 'Tuition',
        dueDate: new Date().toISOString().split('T')[0],
        status: 'Paid'
      });
    } catch (error) {
      console.error('Error adding payment:', error);
      alert('Failed to add payment.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
        <p className="text-slate-400 font-black uppercase tracking-widest text-xs">Generating Financial Report...</p>
      </div>
    );
  }

  const { summary, yearlyTrend } = reportData || {};

  const feeStats = [
    { 
      title: 'Total Collection', 
      value: `$${(summary?.totalCollected / 1000).toFixed(1)}k`, 
      icon: <CheckCircle2 className="text-emerald-500" />, 
      sub: 'Real-time revenue' 
    },
    { 
      title: 'Pending Fees', 
      value: `$${(summary?.pendingTotal / 1000).toFixed(1)}k`, 
      icon: <Clock className="text-amber-500" />, 
      sub: `${summary?.pendingCount || 0} student records` 
    },
    { 
      title: 'Overdue', 
      value: `$${(summary?.overdueTotal / 1000).toFixed(1)}k`, 
      icon: <AlertCircle className="text-rose-500" />, 
      sub: 'Requires immediate action' 
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700 relative">
      {/* Add Payment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
           <Card className="w-full max-w-lg border-none shadow-2xl animate-in zoom-in-95 duration-200">
              <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 pb-6">
                <CardTitle>Add New Payment</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(false)} className="rounded-full">
                  <X size={20} />
                </Button>
              </CardHeader>
              <CardContent className="pt-8">
                <form onSubmit={handleSubmitPayment} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Student ID</label>
                      <div className="relative">
                        <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input name="studentId" value={paymentForm.studentId} onChange={handleInputChange} required type="text" placeholder="STU-001" className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Student Name</label>
                      <input name="studentName" value={paymentForm.studentName} onChange={handleInputChange} required type="text" placeholder="John Doe" className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Amount ($)</label>
                      <div className="relative">
                        <DollarSign size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input name="amount" value={paymentForm.amount} onChange={handleInputChange} required type="number" placeholder="1200" className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Fee Type</label>
                      <select name="type" value={paymentForm.type} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none appearance-none transition-all">
                        <option>Tuition</option>
                        <option>Hostel</option>
                        <option>Exam</option>
                        <option>Transport</option>
                        <option>Library</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Due Date</label>
                      <div className="relative">
                        <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input name="dueDate" value={paymentForm.dueDate} onChange={handleInputChange} required type="date" className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Status</label>
                      <select name="status" value={paymentForm.status} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none appearance-none transition-all">
                        <option>Paid</option>
                        <option>Pending</option>
                        <option>Overdue</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-6 flex gap-3">
                    <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="flex-1 h-12 rounded-2xl">Cancel</Button>
                    <Button type="submit" disabled={submitting} className="flex-1 h-12 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200">
                      {submitting ? <Loader2 className="animate-spin mr-2" size={18} /> : null}
                      Record Payment
                    </Button>
                  </div>
                </form>
              </CardContent>
           </Card>
        </div>
      )}

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Finance & Fees</h1>
          <p className="text-slate-500 font-medium">Monitor revenue collection and student payment records.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 rounded-2xl" onClick={fetchReport}>
            Refresh Report
          </Button>
          <Button className="gap-2 shadow-lg shadow-blue-200" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} /> Add Payment
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {feeStats.map((stat, i) => (
          <Card key={i} className="border-none shadow-xl hover:shadow-2xl transition-all group">
            <CardContent className="p-8">
               <div className="flex justify-between items-start mb-6">
                 <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-2xl border border-slate-100 shadow-inner group-hover:scale-110 transition-transform">
                   {stat.icon}
                 </div>
                 <Button variant="ghost" size="icon" className="text-slate-300"><TrendingUp size={18} /></Button>
               </div>
               <h3 className="text-4xl font-black text-slate-900 mb-1">{stat.value}</h3>
               <p className="text-sm font-black text-slate-400 uppercase tracking-widest">{stat.title}</p>
               <div className="mt-6 pt-6 border-t border-slate-50">
                  <p className="text-xs font-bold text-slate-500 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    {stat.sub}
                  </p>
               </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <Card className="xl:col-span-2 border-none shadow-xl">
          <CardHeader className="border-b border-slate-50 pb-6">
            <CardTitle>Financial Performance</CardTitle>
            <p className="text-sm text-slate-500 font-medium">Comparison of revenue across academic years</p>
          </CardHeader>
          <CardContent className="pt-8">
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={yearlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="year" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fontWeight: 700, fill: '#64748b' }} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fontWeight: 700, fill: '#64748b' }}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="collected" radius={[8, 8, 0, 0]} barSize={40}>
                    {yearlyTrend?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === yearlyTrend.length - 1 ? '#4361ee' : '#cbd5e1'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl bg-blue-600 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <CardHeader className="border-b border-white/10 pb-6 relative z-10">
            <CardTitle className="text-white">Quick Payment</CardTitle>
          </CardHeader>
          <CardContent className="pt-8 space-y-6 relative z-10">
            <div className="space-y-2">
               <label className="text-[10px] font-black uppercase tracking-widest text-blue-200">Enter Student ID</label>
               <input type="text" className="w-full bg-white/10 border border-white/20 rounded-2xl py-3.5 px-6 text-white placeholder-blue-300 font-bold focus:bg-white/20 outline-none" placeholder="e.g. STU-2026-001" />
            </div>
            <div className="space-y-2">
               <label className="text-[10px] font-black uppercase tracking-widest text-blue-200">Select Installment</label>
               <select className="w-full bg-white/10 border border-white/20 rounded-2xl py-3.5 px-6 text-white font-bold focus:bg-white/20 outline-none appearance-none">
                 <option className="text-slate-900">Term 1 - Tuition Fee</option>
                 <option className="text-slate-900">Term 2 - Exam Fee</option>
                 <option className="text-slate-900">Hostel Maintenance</option>
               </select>
            </div>
            <div className="pt-4">
              <Button className="w-full bg-white text-blue-600 hover:bg-blue-50 py-7 text-lg font-black rounded-2xl shadow-2xl">
                Proceed to Payment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FeeDashboard;
