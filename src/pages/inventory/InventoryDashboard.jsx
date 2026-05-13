import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Package, 
  Wrench, 
  CheckCircle, 
  AlertCircle, 
  ClipboardList, 
  Box,
  ArrowUpRight,
  Search,
  Filter,
  Plus
} from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import AddAssetModal from '@/components/inventory/AddAssetModal';
import { fetchAssets } from '@/api/inventoryApi';

const inventoryStats = [
  { title: 'Total Assets', value: '4,520', icon: <Box />, color: 'blue' },
  { title: 'Operational', value: '4,280', icon: <CheckCircle />, color: 'emerald' },
  { title: 'Low Stock Items', value: '12', icon: <AlertCircle />, color: 'amber' },
  { title: 'Under Maintenance', value: '45', icon: <ClipboardList />, color: 'rose' },
];

const categories = [
  { name: 'IT Equipment', items: 1205, status: 'In Stock' },
  { name: 'Lab Supplies', items: 850, status: 'Restocking' },
  { name: 'Furniture', items: 2100, status: 'In Stock' },
  { name: 'Sports Gear', items: 365, status: 'In Stock' },
];

const InventoryDashboard = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [assets, setAssets] = useState([]);

  const loadAssets = async () => {
    try {
      const data = await fetchAssets();
      if (data.success) {
        setAssets(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch assets', error);
    }
  };

  useEffect(() => {
    loadAssets();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Inventory & Assets</h1>
          <p className="text-slate-500 font-medium">Track college equipment, stock, and maintenance.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2 rounded-2xl">
            Asset Reports
          </Button>
          <Button className="gap-2 shadow-lg shadow-blue-200" onClick={() => setIsAddModalOpen(true)}>
            <Plus size={18} /> Add Asset
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {inventoryStats.map((stat, i) => (
          <Card key={i} className="border-none shadow-xl group">
             <CardContent className="p-8">
               <div className="flex justify-between items-start mb-6">
                 <div className="w-14 h-14 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                   {stat.icon}
                 </div>
                 <ArrowUpRight size={18} className="text-slate-300" />
               </div>
               <h3 className="text-4xl font-black text-slate-900 mb-1 tracking-tight">{stat.value}</h3>
               <p className="text-sm font-black text-slate-400 uppercase tracking-widest">{stat.title}</p>
             </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <Card className="xl:col-span-2 border-none shadow-xl overflow-hidden">
          <CardHeader className="border-b border-slate-50 pb-6 flex flex-row items-center justify-between">
            <CardTitle>Asset Categories</CardTitle>
            <div className="flex gap-2">
               <div className="flex items-center bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 text-xs font-bold">
                 <Search size={14} className="mr-2 text-slate-400" />
                 <input type="text" placeholder="Search category..." className="bg-transparent border-none focus:outline-none w-32" />
               </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
             <div className="divide-y divide-slate-50">
               {categories.map((cat, i) => (
                 <div key={i} className="p-8 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xl">📦</div>
                       <div>
                          <p className="font-black text-slate-900">{cat.name}</p>
                          <p className="text-xs font-bold text-slate-400">{cat.items} Total Items</p>
                       </div>
                    </div>
                    <Badge variant={cat.status === 'In Stock' ? 'success' : 'warning'}>{cat.status}</Badge>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl relative overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <CardHeader className="border-b border-white/10 pb-6 relative z-10">
            <CardTitle className="text-white">Maintenance Alert</CardTitle>
          </CardHeader>
          <CardContent className="pt-8 space-y-6 relative z-10">
            <div className="flex items-center gap-4 p-5 rounded-[1.5rem] bg-white/10 border border-white/20 backdrop-blur-sm">
               <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl">🛠️</div>
               <div>
                  <p className="text-lg font-black leading-tight">45 Items Need Service</p>
                  <p className="text-xs font-bold text-blue-200 uppercase tracking-widest mt-1">Next check: Tomorrow</p>
               </div>
            </div>
            <div className="space-y-4">
               <p className="text-xs font-black text-blue-200 uppercase tracking-widest">Priority Requests</p>
               {[
                 { item: 'Lab Projector #02', due: 'Today' },
                 { item: 'AC Unit Block B', due: 'Overdue' }
               ].map((req, i) => (
                 <div key={i} className="flex justify-between items-center bg-white/5 p-4 rounded-xl">
                    <span className="text-sm font-bold">{req.item}</span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${req.due === 'Overdue' ? 'bg-rose-500' : 'bg-amber-500'}`}>{req.due}</span>
                 </div>
               ))}
            </div>
            <Button className="w-full bg-white text-blue-600 hover:bg-blue-50 py-6 rounded-2xl font-black mt-4">
              Schedule Maintenance
            </Button>
          </CardContent>
        </Card>
      </div>

      {assets.length > 0 && (
        <Card className="border-none shadow-xl mt-8">
          <CardHeader className="border-b border-slate-50 pb-6">
            <CardTitle>Recent Assets</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-slate-500">
                <thead className="text-xs text-slate-400 uppercase bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 rounded-tl-xl">Asset ID</th>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 rounded-tr-xl">Location</th>
                  </tr>
                </thead>
                <tbody>
                  {assets.map((asset, i) => (
                    <tr key={i} className="bg-white border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-900">{asset.assetId}</td>
                      <td className="px-6 py-4 font-medium">{asset.name}</td>
                      <td className="px-6 py-4">{asset.category}</td>
                      <td className="px-6 py-4">
                        <Badge variant={asset.status === 'Available' ? 'success' : asset.status === 'In Use' ? 'default' : 'warning'}>
                          {asset.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">{asset.location || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      <AddAssetModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onSuccess={loadAssets} 
      />
    </div>
  );
};

export default InventoryDashboard;
