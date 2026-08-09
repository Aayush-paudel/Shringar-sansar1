'use client';

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  DollarSign,
  AlertTriangle,
  ArrowUpRight,
  Plus
} from 'lucide-react';
import AddProductModal from '@/components/admin/AddProductModal';
import { cn } from '@/lib/utils';

export default function AdminDashboard() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [products, setProducts] = useState<any[]>([]);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/admin/products');
      const data = await res.json();
      if (Array.isArray(data)) setProducts(data);
    } catch (e) {
      console.error("Failed to load products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="space-y-8">
      {/* Action Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-shringar-plum tracking-tight">Dashboard Overview</h2>
          <p className="text-sm text-gray-500">Real-time stats for Shringar Sansar</p>
        </div>
        <button 
          onClick={() => setModalOpen(true)}
          className="bg-shringar-plum text-shringar-cream px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center gap-2 hover:bg-shringar-plum/90 transition shadow-lg"
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      <AddProductModal 
        isOpen={isModalOpen} 
        onClose={() => setModalOpen(false)} 
        onRefresh={fetchProducts} 
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue" 
          value="Rs. 1,24,500" 
          change="+12.5%" 
          icon={<DollarSign className="text-green-600" />} 
        />
        <StatCard 
          title="Total Orders" 
          value="45" 
          change="+8%" 
          icon={<ShoppingBag className="text-blue-600" />} 
        />
        <StatCard 
          title="Total Customers" 
          value="850" 
          change="+18%" 
          icon={<Users className="text-purple-600" />} 
        />
        <StatCard 
          title="Active Visitors" 
          value="12" 
          change="Live" 
          isLive
          icon={<TrendingUp className="text-shringar-gold" />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b flex justify-between items-center">
            <h3 className="font-bold text-shringar-plum">Recent Orders</h3>
            <button className="text-sm text-shringar-gold font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 uppercase text-xs font-bold">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <OrderRow id="#ORD-721" customer="Anjali Sharma" status="Pending" total="Rs. 2,450" />
                <OrderRow id="#ORD-720" customer="Bishal Thapa" status="Shipped" total="Rs. 1,120" />
                <OrderRow id="#ORD-719" customer="Sita Kumari" status="Delivered" total="Rs. 5,600" />
                <OrderRow id="#ORD-718" customer="Rajesh Gurung" status="Verifying" total="Rs. 890" />
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts & Inventory */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-shringar-plum mb-4 flex items-center gap-2">
              <AlertTriangle size={18} className="text-red-500" />
              Low Stock Alerts
            </h3>
            <div className="space-y-4">
              {products.filter(p => p.stock < 5).length > 0 ? (
                products.filter(p => p.stock < 5).map((p: any) => (
                  <LowStockItem key={p.id} name={p.name} stock={p.stock} />
                ))
              ) : (
                <p className="text-xs text-gray-400 italic">No low stock items currently.</p>
              )}
              {/* Dummy data for visual reference */}
              <LowStockItem name="Matte Lipstick (Ruby)" stock={3} />
              <LowStockItem name="Hydrating Primer" stock={1} />
            </div>
          </div>

          <div className="bg-shringar-plum p-6 rounded-xl shadow-lg text-shringar-cream">
            <h3 className="font-bold mb-2">Need Help?</h3>
            <p className="text-shringar-rose text-xs mb-4">You have 3 pending support requests from customers.</p>
            <button className="w-full bg-shringar-gold text-shringar-plum py-2 rounded font-bold text-xs uppercase tracking-widest">Open Support</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, icon, isLive = false }: any) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
        <span className={cn(
          "text-xs font-bold px-2 py-1 rounded",
          isLive ? "bg-shringar-gold/20 text-shringar-plum animate-pulse" : "bg-green-100 text-green-700"
        )}>
          {change}
        </span>
      </div>
      <h4 className="text-gray-500 text-sm font-medium">{title}</h4>
      <p className="text-2xl font-bold text-shringar-plum">{value}</p>
    </div>
  );
}

function OrderRow({ id, customer, status, total }: any) {
  const statusColors: any = {
    'Pending': 'bg-yellow-100 text-yellow-700',
    'Shipped': 'bg-blue-100 text-blue-700',
    'Delivered': 'bg-green-100 text-green-700',
    'Verifying': 'bg-purple-100 text-purple-700',
  };

  return (
    <tr className="hover:bg-gray-50 transition">
      <td className="px-6 py-4 font-medium text-shringar-plum">{id}</td>
      <td className="px-6 py-4">{customer}</td>
      <td className="px-6 py-4">
        <span className={cn("px-2 py-1 rounded-full text-[10px] font-bold uppercase", statusColors[status])}>
          {status}
        </span>
      </td>
      <td className="px-6 py-4 font-bold">{total}</td>
      <td className="px-6 py-4 text-right">
        <button className="text-gray-400 hover:text-shringar-plum"><ArrowUpRight size={18} /></button>
      </td>
    </tr>
  );
}

function LowStockItem({ name, stock }: any) {
  return (
    <div className="flex justify-between items-center text-sm border-b border-gray-50 pb-2">
      <span className="text-gray-600">{name}</span>
      <span className="font-bold text-red-500">{stock} left</span>
    </div>
  );
}
