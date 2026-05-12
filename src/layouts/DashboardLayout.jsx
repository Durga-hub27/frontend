import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/utils/cn';
import { 
  LayoutDashboard, 
  UserPlus, 
  CreditCard, 
  Home, 
  Bus, 
  Package, 
  Users, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  Settings,
  Bell,
  Search,
  Menu,
  X
} from 'lucide-react';

const sidebarItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', color: 'text-blue-500' },
  { name: 'Admissions', icon: UserPlus, path: '/admissions', color: 'text-emerald-500' },
  { name: 'Fees', icon: CreditCard, path: '/fees', color: 'text-amber-500' },
  { name: 'Hostel', icon: Home, path: '/hostel', color: 'text-indigo-500' },
  { name: 'Transport', icon: Bus, path: '/transport', color: 'text-rose-500' },
  { name: 'Inventory', icon: Package, path: '/inventory', color: 'text-violet-500' },
  { name: 'HR & Payroll', icon: Users, path: '/hr-payroll', color: 'text-cyan-500' },
];

const Sidebar = ({ collapsed, setCollapsed, mobile, setMobileOpen }) => {
  const location = useLocation();

  return (
    <aside className={cn(
      "bg-white border-r border-slate-200 transition-all duration-300 flex flex-col z-50",
      collapsed ? "w-20" : "w-72",
      mobile ? "fixed inset-y-0 left-0" : "relative hidden md:flex"
    )}>
      <div className="p-6 flex items-center justify-between">
        <div className={cn("flex items-center gap-3 overflow-hidden transition-all", collapsed && !mobile ? "w-0 opacity-0" : "w-auto opacity-100")}>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-200">C</div>
          <span className="text-xl font-black tracking-tight text-slate-900 whitespace-nowrap">CampusSync</span>
        </div>
        {mobile && (
          <button onClick={() => setMobileOpen(false)} className="md:hidden p-2 text-slate-500">
            <X size={20} />
          </button>
        )}
      </div>

      <nav className="flex-1 px-4 space-y-2 py-4 overflow-y-auto">
        {!collapsed && <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Main Navigation</p>}
        {sidebarItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all relative group",
                isActive 
                  ? "bg-blue-600 text-white shadow-xl shadow-blue-200" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon size={22} className={cn("transition-colors", isActive ? "text-white" : item.color)} />
              <span className={cn("transition-all duration-300 whitespace-nowrap", collapsed && !mobile ? "opacity-0 w-0" : "opacity-100 w-auto")}>
                {item.name}
              </span>
              {collapsed && !mobile && (
                <div className="absolute left-full ml-4 px-3 py-2 bg-slate-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                  {item.name}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="hidden md:flex w-full items-center justify-center p-3 rounded-2xl bg-slate-50 text-slate-500 hover:bg-slate-100 transition-all"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
        <div className={cn("mt-4 p-4 rounded-3xl bg-slate-900 text-white relative overflow-hidden group transition-all", collapsed ? "opacity-0 h-0 p-0" : "opacity-100")}>
          <p className="text-xs font-bold opacity-60 mb-1">Signed in as</p>
          <p className="text-sm font-black truncate">Dr. Rajesh Kumar</p>
          <button className="mt-4 text-xs font-black text-blue-400 hover:text-blue-300 flex items-center gap-2">
            <LogOut size={14} /> Logout
          </button>
        </div>
      </div>
    </aside>
  );
};

const Topbar = ({ setMobileOpen }) => {
  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button onClick={() => setMobileOpen(true)} className="md:hidden p-2 bg-slate-100 rounded-xl text-slate-600">
          <Menu size={20} />
        </button>
        <div className="hidden lg:flex items-center bg-slate-100 px-4 py-2.5 rounded-2xl w-96 border border-transparent focus-within:border-blue-200 focus-within:bg-white transition-all">
          <Search size={18} className="text-slate-400 mr-3" />
          <input type="text" placeholder="Search students, faculty, records..." className="bg-transparent border-none focus:outline-none text-sm w-full font-semibold" />
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-6">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
          System Online
        </div>
        
        <button className="relative p-2.5 text-slate-500 hover:bg-slate-100 rounded-2xl transition-all">
          <Bell size={22} />
          <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="w-px h-8 bg-slate-200 mx-1 hidden sm:block"></div>

        <div className="flex items-center gap-3 pl-2 cursor-pointer group">
          <div className="text-right hidden md:block">
            <p className="text-sm font-black text-slate-900 leading-none mb-1">Administrator</p>
            <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">IT Department</p>
          </div>
          <div className="w-11 h-11 rounded-2xl overflow-hidden border-2 border-white shadow-md group-hover:border-blue-400 transition-all">
            <img src="https://ui-avatars.com/api/?name=Admin+User&background=4361ee&color=fff" alt="User" />
          </div>
        </div>
      </div>
    </header>
  );
};

const DashboardLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#f8fafd] overflow-hidden font-sans antialiased text-slate-900">
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 md:hidden transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <Sidebar 
        collapsed={collapsed} 
        setCollapsed={setCollapsed} 
        mobile={mobileOpen} 
        setMobileOpen={setMobileOpen} 
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar setMobileOpen={setMobileOpen} />
        
        <main className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar">
          <div className="p-6 md:p-10 max-w-[1600px] mx-auto animate-in fade-in duration-500">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
