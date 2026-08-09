'use client';

import React, { useState } from 'react';
import { PackagePlus, X, Save, Image as ImageIcon } from 'lucide-react';

export default function AddProductModal({ isOpen, onClose, onRefresh }: any) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    categoryName: 'Skincare',
    imageUrl: '',
    isFeatured: false
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        onRefresh();
        onClose();
        setFormData({ name: '', description: '', price: '', stock: '', categoryName: 'Skincare', imageUrl: '', isFeatured: false });
      }
    } catch (err) {
      alert("Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-shringar-plum/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-shringar-rose/20">
        <div className="bg-shringar-plum p-6 flex justify-between items-center text-shringar-cream">
          <div className="flex items-center gap-3">
            <PackagePlus />
            <h2 className="text-xl font-bold uppercase tracking-tight">Add New Product</h2>
          </div>
          <button onClick={onClose} className="hover:rotate-90 transition"><X /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Product Name</label>
              <input 
                required
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-shringar-gold outline-none"
                placeholder="e.g. Matte Red Lipstick"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Category</label>
              <select 
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                value={formData.categoryName}
                onChange={(e) => setFormData({...formData, categoryName: e.target.value})}
              >
                <option>Skincare</option>
                <option>Makeup</option>
                <option>Haircare</option>
                <option>Fragrance</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Price (Rs.)</label>
              <input 
                required type="number"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                placeholder="0.00"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Stock Level</label>
              <input 
                required type="number"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                placeholder="Quantity"
                value={formData.stock}
                onChange={(e) => setFormData({...formData, stock: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Description</label>
            <textarea 
              rows={3}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none"
              placeholder="Tell customers about this product..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Image URL</label>
            <div className="flex gap-2">
              <input 
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none"
                placeholder="https://images.unsplash.com/..."
                value={formData.imageUrl}
                onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
              />
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 border border-dashed border-gray-300">
                {formData.imageUrl ? <img src={formData.imageUrl} className="w-full h-full object-cover rounded-xl" /> : <ImageIcon size={20} />}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input 
              type="checkbox" 
              id="featured"
              className="w-4 h-4 accent-shringar-gold"
              checked={formData.isFeatured}
              onChange={(e) => setFormData({...formData, isFeatured: e.target.checked})}
            />
            <label htmlFor="featured" className="text-sm font-bold text-shringar-plum">Show in "Featured" section on Homepage</label>
          </div>

          <button 
            disabled={loading}
            className="w-full bg-shringar-gold text-shringar-plum py-4 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] transition shadow-lg disabled:opacity-50"
          >
            <Save size={18} /> {loading ? 'Saving...' : 'Save Product'}
          </button>
        </form>
      </div>
    </div>
  );
}
