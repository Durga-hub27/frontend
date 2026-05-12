import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const AdminLayout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: '🏠', path: '/admin/dashboard' },
    { name: 'Users', icon: '👥', path: '/admin/users' },
    { name: 'Products', icon: '📦', path: '/admin/products' },
    { name: 'Orders', icon: '🛒', path: '/admin/orders' },
    { name: 'Settings', icon: '⚙️', path: '/admin/settings' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-72 bg-white border-r border-slate-200">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-100">A</div>
          <span className="text-xl font-black tracking-tight text-slate-900">Antigravity</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 py-4">
          <p className="px-4 text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Main Menu</p>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-105' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-6">
          <div className="bg-slate-900 rounded-3xl p-6 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>
            <p className="text-sm font-bold mb-1 opacity-80 text-blue-300">Upgrade to</p>
            <p className="text-xl font-black mb-4">Pro Plan</p>
            <button className="bg-white text-slate-900 px-4 py-2 rounded-xl text-xs font-black hover:bg-blue-50 transition-all">Get Access</button>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 flex flex-col relative overflow-y-auto">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-2 bg-slate-100 rounded-lg"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              ☰
            </button>
            <h2 className="text-xl font-black text-slate-900 hidden sm:block">Dashboard</h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center bg-slate-100 px-4 py-2 rounded-2xl w-80">
              <span className="text-slate-400 mr-2">🔍</span>
              <input type="text" placeholder="Search tasks, users, analytics..." className="bg-transparent border-none focus:outline-none text-sm w-full font-semibold" />
            </div>
            
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-all">
                🔔
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="h-8 w-px bg-slate-200"></div>
              <div className="flex items-center gap-3 cursor-pointer group">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-black text-slate-900 leading-none mb-1">Admin User</p>
                  <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Super Admin</p>
                </div>
                <div className="w-10 h-10 bg-slate-200 rounded-2xl overflow-hidden border-2 border-white shadow-sm group-hover:border-blue-400 transition-all">
                  <img src="https://ui-avatars.com/api/?name=Admin+User&background=4361ee&color=fff" alt="Avatar" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6 md:p-10 max-w-7xl">
          {children}
        </div>
      </main>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="absolute top-0 left-0 w-72 h-full bg-white p-6 shadow-2xl animate-slide-in" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black">A</div>
                <span className="font-black">Antigravity</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-2xl">✕</button>
            </div>
            <nav className="space-y-4">
              {menuItems.map(item => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="flex items-center gap-4 px-4 py-3 rounded-xl text-slate-600 font-bold hover:bg-slate-50"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="text-xl">{item.icon}</span>
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLayout;
