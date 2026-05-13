import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Briefcase, Calendar, Wallet, PieChart, TrendingUp, Search, UserPlus } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import AddEmployeeModal from '@/components/hr-payroll/AddEmployeeModal';
import { fetchEmployees } from '@/api/hrApi';

const hrStats = [
  { title: 'Total Employees', value: '245', icon: <Users />, color: 'blue' },
  { title: 'New Hires', value: '12', icon: <UserPlus />, color: 'emerald' },
  { title: 'On Leave', value: '18', icon: <Calendar />, color: 'amber' },
  { title: 'Total Payroll', value: '$420k', icon: <Wallet />, color: 'indigo' },
];

const hrData = [
  { dept: 'Academic', count: 120 },
  { dept: 'Admin', count: 45 },
  { dept: 'IT', count: 30 },
  { dept: 'Support', count: 50 },
];

const HRDashboard = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [employees, setEmployees] = useState([]);

  const loadEmployees = async () => {
    try {
      const data = await fetchEmployees();
      if (data.success) {
        setEmployees(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch employees', error);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Human Resources</h1>
          <p className="text-slate-500 font-medium">Manage faculty, staff, and payroll operations.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 rounded-2xl">
            Attendance Log
          </Button>
          <Button className="gap-2 shadow-lg shadow-blue-200" onClick={() => setIsAddModalOpen(true)}>
            <UserPlus size={18} /> Add Employee
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {hrStats.map((stat, i) => (
          <Card key={i} className="border-none shadow-xl">
             <CardContent className="p-8">
               <div className="flex justify-between items-start mb-6">
                 <div className="w-14 h-14 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center border border-slate-100">
                   {stat.icon}
                 </div>
                 <Badge variant="outline" className="text-emerald-600 border-emerald-100 bg-emerald-50">+5%</Badge>
               </div>
               <h3 className="text-4xl font-black text-slate-900 mb-1 tracking-tight">{stat.value}</h3>
               <p className="text-sm font-black text-slate-400 uppercase tracking-widest">{stat.title}</p>
             </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <Card className="xl:col-span-2 border-none shadow-xl">
          <CardHeader className="border-b border-slate-50 pb-6">
            <CardTitle>Department Distribution</CardTitle>
            <p className="text-sm text-slate-500 font-medium">Headcount across different college sectors</p>
          </CardHeader>
          <CardContent className="pt-8">
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hrData} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis 
                    type="category" 
                    dataKey="dept" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fontWeight: 700, fill: '#64748b' }}
                  />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="count" radius={[0, 8, 8, 0]} barSize={30}>
                    {hrData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={['#4361ee', '#4cc9f0', '#4895ef', '#7209b7'][index % 4]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl">
          <CardHeader className="border-b border-slate-50 pb-6 flex flex-row items-center justify-between">
            <CardTitle>Leave Requests</CardTitle>
            <span className="text-[10px] font-black bg-rose-50 text-rose-600 px-2 py-1 rounded-lg">8 NEW</span>
          </CardHeader>
          <CardContent className="p-0">
             <div className="divide-y divide-slate-50">
               {[
                 { name: 'Dr. Sunita Rao', dept: 'Mathematics', type: 'Sick Leave', duration: '2 Days' },
                 { name: 'Prof. Arjun Singh', dept: 'Physics', type: 'Casual Leave', duration: '1 Day' },
                 { name: 'Ms. Clara D\'Souza', dept: 'Admin', type: 'Medical', duration: '5 Days' },
               ].map((req, i) => (
                 <div key={i} className="p-6 hover:bg-slate-50/50 transition-colors group">
                    <div className="flex items-center justify-between mb-2">
                       <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs">{req.name[0]}</div>
                          <div>
                             <p className="text-sm font-black text-slate-900 leading-none">{req.name}</p>
                             <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">{req.dept}</p>
                          </div>
                       </div>
                       <p className="text-xs font-black text-blue-600">{req.duration}</p>
                    </div>
                    <div className="flex gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                       <Button size="sm" className="flex-1 rounded-xl bg-emerald-600 text-white h-8 text-[10px]">Approve</Button>
                       <Button size="sm" variant="outline" className="flex-1 rounded-xl h-8 text-[10px]">Decline</Button>
                    </div>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>
      </div>

      {employees.length > 0 && (
        <Card className="border-none shadow-xl mt-8">
          <CardHeader className="border-b border-slate-50 pb-6">
            <CardTitle>Recent Employees</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-500">
                <thead className="text-xs text-slate-400 uppercase bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 rounded-tl-xl">Employee ID</th>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Department</th>
                    <th className="px-6 py-4">Designation</th>
                    <th className="px-6 py-4">Salary</th>
                    <th className="px-6 py-4 rounded-tr-xl">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((emp, i) => (
                    <tr key={i} className="bg-white border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-900">{emp.employeeId}</td>
                      <td className="px-6 py-4 font-medium">{emp.firstName} {emp.lastName}</td>
                      <td className="px-6 py-4">{emp.department}</td>
                      <td className="px-6 py-4">{emp.designation}</td>
                      <td className="px-6 py-4 font-medium text-slate-900">${emp.salary.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <Badge variant={emp.status === 'Active' ? 'success' : emp.status === 'On Leave' ? 'warning' : 'destructive'}>
                          {emp.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      <AddEmployeeModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onSuccess={loadEmployees} 
      />
    </div>
  );
};

export default HRDashboard;
