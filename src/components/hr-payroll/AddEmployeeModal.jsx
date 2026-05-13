import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Loader2, User, Hash, Briefcase, Wallet, Activity, Component } from 'lucide-react';
import { createEmployee } from '@/api/hrApi';

const AddEmployeeModal = ({ isOpen, onClose, onSuccess }) => {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    employeeId: '',
    firstName: '',
    lastName: '',
    department: '',
    designation: '',
    salary: '',
    status: 'Active'
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.employeeId || !form.firstName || !form.lastName || !form.department || !form.salary) return;
    
    setSubmitting(true);
    try {
      await createEmployee({
        ...form,
        salary: Number(form.salary)
      });
      alert('Employee added successfully!');
      setForm({
        employeeId: '',
        firstName: '',
        lastName: '',
        department: '',
        designation: '',
        salary: '',
        status: 'Active'
      });
      if (onSuccess) onSuccess();
      onClose();
    } catch (error) {
      console.error('Error adding employee:', error);
      alert(error.message || 'Failed to add employee.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <Card className="w-full max-w-lg border-none shadow-2xl animate-in zoom-in-95 duration-200">
        <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 pb-6">
          <CardTitle>Add New Employee</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
            <X size={20} />
          </Button>
        </CardHeader>
        <CardContent className="pt-8 max-h-[80vh] overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Employee ID</label>
              <div className="relative">
                <Hash size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  required 
                  name="employeeId"
                  type="text" 
                  value={form.employeeId}
                  onChange={handleChange}
                  placeholder="e.g. EMP-001" 
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">First Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    required 
                    name="firstName"
                    type="text" 
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="First name" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-10 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Last Name</label>
                <div className="relative">
                  <input 
                    required 
                    name="lastName"
                    type="text" 
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Last name" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" 
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Department</label>
              <div className="relative">
                <Component size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <select 
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all appearance-none"
                >
                  <option value="" disabled>Select a department</option>
                  <option value="Academic">Academic</option>
                  <option value="Admin">Admin</option>
                  <option value="IT">IT</option>
                  <option value="Support">Support</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Designation</label>
              <div className="relative">
                <Briefcase size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  required 
                  name="designation"
                  type="text" 
                  value={form.designation}
                  onChange={handleChange}
                  placeholder="e.g. Professor" 
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Salary ($)</label>
                <div className="relative">
                  <Wallet size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    required 
                    name="salary"
                    type="number" 
                    min="0"
                    value={form.salary}
                    onChange={handleChange}
                    placeholder="Annual Salary" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-10 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" 
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Status</label>
                <div className="relative">
                  <Activity size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select 
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-10 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all appearance-none"
                  >
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                    <option value="Terminated">Terminated</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-6 flex gap-3">
              <Button type="button" variant="outline" onClick={onClose} className="flex-1 h-12 rounded-2xl">Cancel</Button>
              <Button type="submit" disabled={submitting} className="flex-1 h-12 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200">
                {submitting ? <Loader2 className="animate-spin mr-2" size={18} /> : null}
                Save Employee
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddEmployeeModal;
