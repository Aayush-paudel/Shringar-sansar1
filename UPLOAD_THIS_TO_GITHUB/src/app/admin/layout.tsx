import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Settings, 
  BarChart3,
  LogOut
} from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-shringar-plum text-shringar-cream">
        <div className="p-6">
          <h2 className="text-xl font-bold tracking-tighter">SS ADMIN</h2>
        </div>
        <nav className="mt-6 px-4 space-y-2">
          <SidebarItem icon={<LayoutDashboard size={20} />} label="Overview" active />
          <SidebarItem icon={<Package size={20} />} label="Products" />
          <SidebarItem icon={<ShoppingCart size={20} />} label="Orders" />
          <SidebarItem icon={<Users size={20} />} label="Customers" />
          <SidebarItem icon={<BarChart3 size={20} />} label="Analytics" />
          <SidebarItem icon={<Settings size={20} />} label="Settings" />
        </nav>
        <div className="absolute bottom-0 w-64 p-4 border-t border-shringar-cream/10">
          <button className="flex items-center gap-3 text-shringar-rose hover:text-white transition w-full">
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-shringar-plum uppercase tracking-widest">Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-500 italic">Welcome, Administrator</span>
            <div className="w-8 h-8 bg-shringar-gold rounded-full flex items-center justify-center text-shringar-plum font-bold">A</div>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a 
      href="#" 
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-lg transition text-sm font-medium",
        active ? "bg-shringar-gold text-shringar-plum" : "hover:bg-white/10 text-shringar-rose/70 hover:text-shringar-cream"
      )}
    >
      {icon}
      {label}
    </a>
  );
}

import { cn } from '@/lib/utils';
