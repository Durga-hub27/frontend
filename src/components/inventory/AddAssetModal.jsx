import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Loader2, Package, Tag, Hash, MapPin, Activity } from 'lucide-react';
import { createAsset } from '@/api/inventoryApi';

const AddAssetModal = ({ isOpen, onClose, onSuccess }) => {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    assetId: '',
    name: '',
    category: '',
    status: 'Available',
    location: '',
    condition: ''
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.assetId || !form.name || !form.category) return;
    
    setSubmitting(true);
    try {
      await createAsset(form);
      alert('Asset added successfully!');
      setForm({
        assetId: '',
        name: '',
        category: '',
        status: 'Available',
        location: '',
        condition: ''
      });
      if (onSuccess) onSuccess();
      onClose();
    } catch (error) {
      console.error('Error adding asset:', error);
      alert(error.message || 'Failed to add asset.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-none shadow-2xl animate-in zoom-in-95 duration-200">
        <CardHeader className="flex flex-row items-center justify-between border-b border-slate-50 pb-6">
          <CardTitle>Add New Asset</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
            <X size={20} />
          </Button>
        </CardHeader>
        <CardContent className="pt-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Asset ID</label>
              <div className="relative">
                <Hash size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  required 
                  name="assetId"
                  type="text" 
                  value={form.assetId}
                  onChange={handleChange}
                  placeholder="e.g. AST-1001" 
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Asset Name</label>
              <div className="relative">
                <Package size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  required 
                  name="name"
                  type="text" 
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Dell XPS 15" 
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Category</label>
              <div className="relative">
                <Tag size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <select 
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-12 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all appearance-none"
                >
                  <option value="" disabled>Select a category</option>
                  <option value="IT Equipment">IT Equipment</option>
                  <option value="Lab Supplies">Lab Supplies</option>
                  <option value="Furniture">Furniture</option>
                  <option value="Sports Gear">Sports Gear</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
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
                    <option value="Available">Available</option>
                    <option value="In Use">In Use</option>
                    <option value="Under Maintenance">Under Maintenance</option>
                    <option value="Retired">Retired</option>
                  </select>
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Location</label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    name="location"
                    type="text" 
                    value={form.location}
                    onChange={handleChange}
                    placeholder="e.g. Lab 3" 
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 pl-10 pr-4 text-sm font-bold focus:bg-white focus:border-blue-500 outline-none transition-all" 
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 flex gap-3">
              <Button type="button" variant="outline" onClick={onClose} className="flex-1 h-12 rounded-2xl">Cancel</Button>
              <Button type="submit" disabled={submitting} className="flex-1 h-12 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200">
                {submitting ? <Loader2 className="animate-spin mr-2" size={18} /> : null}
                Save Asset
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddAssetModal;
