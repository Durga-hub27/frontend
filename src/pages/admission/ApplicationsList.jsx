import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, MoreVertical, Eye, Edit, Trash2, Plus, Loader2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getApiUrl } from '@/api/config';
import { cn } from '@/utils/cn';

const ApplicationsList = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [deptFilter, setDeptFilter] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchApplications();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, statusFilter, deptFilter]);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (statusFilter !== 'All') params.status = statusFilter;
      if (deptFilter !== 'All') params.department = deptFilter;

      const response = await axios.get(getApiUrl('/api/applications'), { params });
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setDeptFilter('All');
  };

  const handleExport = () => {
    window.location.href = getApiUrl('/api/applications/export');
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Admission Applications</h1>
          <p className="text-slate-500 font-medium">Manage and track all new student applications.</p>
        </div>
        <Button 
          className="gap-2 shadow-lg shadow-blue-200"
          onClick={() => navigate('/admissions/new')}
        >
          <Plus size={18} /> New Application
        </Button>
      </div>

      <Card className="border-none shadow-xl overflow-hidden">
        <div className="p-6 border-b border-slate-50 bg-slate-50/30 space-y-4">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div className="flex items-center bg-white px-4 py-2 rounded-2xl border border-slate-200 w-full md:w-96 focus-within:border-blue-300 transition-all shadow-sm">
              <Search size={18} className="text-slate-400 mr-2" />
              <input 
                type="text" 
                placeholder="Search by name or ID..." 
                className="bg-transparent border-none focus:outline-none text-sm w-full font-semibold" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && <X size={14} className="text-slate-300 cursor-pointer hover:text-slate-500" onClick={() => setSearchTerm('')} />}
            </div>
            <div className="flex gap-3">
              <Button 
                variant={showFilters ? "default" : "outline"} 
                className="gap-2 rounded-2xl"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter size={18} /> Filters
              </Button>
              <Button 
                variant="outline" 
                className="gap-2 rounded-2xl"
                onClick={handleExport}
              >
                Export CSV
              </Button>
            </div>
          </div>

          {/* Expanded Filters */}
          <div className={cn(
            "grid grid-cols-1 md:grid-cols-3 gap-4 overflow-hidden transition-all duration-300",
            showFilters ? "max-h-40 opacity-100 mt-4" : "max-h-0 opacity-0"
          )}>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Status</label>
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold focus:outline-none focus:border-blue-300"
              >
                <option>All</option>
                <option>Pending</option>
                <option>Approved</option>
                <option>Under Review</option>
                <option>Rejected</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Department</label>
              <select 
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold focus:outline-none focus:border-blue-300"
              >
                <option>All</option>
                <option>Computer Science</option>
                <option>Electronics</option>
                <option>Mechanical</option>
                <option>Civil Engineering</option>
              </select>
            </div>
            <div className="flex items-end">
              <Button variant="ghost" className="text-xs font-black text-slate-400 hover:text-rose-500 gap-2 mb-0.5" onClick={clearFilters}>
                Clear All Filters
              </Button>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto min-h-[400px]">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-32">
               <Loader2 className="animate-spin text-blue-600 mb-4" size={40} />
               <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Filtering records...</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Application ID</th>
                  <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Student Name</th>
                  <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Department</th>
                  <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Score</th>
                  <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                  <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {applications.length > 0 ? (
                  applications.map((app, i) => (
                    <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-5 font-bold text-slate-900">{app.applicationId}</td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-sm">
                            {app.firstName[0]}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{app.firstName} {app.lastName}</span>
                            <span className="text-[10px] font-bold text-slate-400">{formatDate(app.createdAt)}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5 font-bold text-slate-600 text-sm">{app.department}</td>
                      <td className="px-8 py-5">
                         <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className="bg-blue-600 h-full rounded-full" style={{ width: app.score }}></div>
                         </div>
                         <span className="text-[10px] font-black text-slate-400 mt-1 inline-block">{app.score} Score</span>
                      </td>
                      <td className="px-8 py-5">
                        <Badge variant={
                          app.status === 'Approved' ? 'success' : 
                          app.status === 'Pending' ? 'warning' : 
                          app.status === 'Rejected' ? 'destructive' : 'default'
                        }>
                          {app.status}
                        </Badge>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600"><Eye size={16} /></Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-emerald-600"><Edit size={16} /></Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-rose-600"><Trash2 size={16} /></Button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-8 py-32 text-center">
                       <div className="flex flex-col items-center text-slate-300">
                          <Search size={48} className="mb-4 opacity-20" />
                          <p className="font-black uppercase tracking-widest text-xs">No matching applications found</p>
                          <p className="text-[10px] font-bold mt-2">Try adjusting your filters or search term</p>
                       </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
        <div className="p-6 bg-slate-50/30 border-t border-slate-50 flex items-center justify-between">
           <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">Showing {applications.length} results</p>
           <div className="flex gap-2">
              <Button variant="outline" size="sm" className="rounded-xl px-4">Previous</Button>
              <Button variant="outline" size="sm" className="rounded-xl px-4 bg-white shadow-sm border-blue-200 text-blue-600">1</Button>
              <Button variant="outline" size="sm" className="rounded-xl px-4">2</Button>
              <Button variant="outline" size="sm" className="rounded-xl px-4">Next</Button>
           </div>
        </div>
      </Card>
    </div>
  );
};

export default ApplicationsList;
