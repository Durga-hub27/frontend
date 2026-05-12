import React from 'react';

const Dashboard = () => {
  const stats = [
    { title: 'Total Revenue', value: '$128,430', trend: '+12.5%', color: 'blue', icon: '💰' },
    { title: 'Total Orders', value: '4,521', trend: '+8.2%', color: 'indigo', icon: '🛒' },
    { title: 'New Customers', value: '1,205', trend: '-3.1%', color: 'amber', icon: '👥' },
    { title: 'Active Projects', value: '840', trend: '+2.4%', color: 'emerald', icon: '🚀' },
  ];

  const recentOrders = [
    { id: '#ORD-7231', user: 'Alex Morgan', date: 'Oct 24, 2023', amount: '$124.50', status: 'Delivered' },
    { id: '#ORD-7232', user: 'Sarah Wilson', date: 'Oct 24, 2023', amount: '$56.00', status: 'Pending' },
    { id: '#ORD-7233', user: 'Mike Ross', date: 'Oct 23, 2023', amount: '$210.20', status: 'Shipped' },
    { id: '#ORD-7234', user: 'Emma Stone', date: 'Oct 22, 2023', amount: '$89.00', status: 'Cancelled' }
  ];

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Overview</h1>
          <p className="text-slate-500 font-medium">Welcome back, Admin. Here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 px-4 py-2.5 rounded-2xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2">
            📅 Last 30 Days
          </button>
          <button className="bg-blue-600 text-white px-6 py-2.5 rounded-2xl text-sm font-black hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="flex justify-between items-start mb-6">
              <div className={`text-3xl p-3 bg-${stat.color}-50 rounded-2xl`}>{stat.icon}</div>
              <span className={`text-xs font-black px-2 py-1 rounded-lg ${
                stat.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
              }`}>
                {stat.trend}
              </span>
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-1 tracking-tight">{stat.value}</h3>
            <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Orders Table */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center">
            <h3 className="text-xl font-black text-slate-900">Recent Transactions</h3>
            <button className="text-blue-600 text-sm font-black hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Order ID</th>
                  <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Customer</th>
                  <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Amount</th>
                  <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentOrders.map((order, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-5 font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{order.id}</td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs">
                          {order.user[0]}
                        </div>
                        <span className="font-bold text-slate-700">{order.user}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 font-black text-slate-900">{order.amount}</td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-600' :
                        order.status === 'Pending' ? 'bg-amber-50 text-amber-600' :
                        order.status === 'Cancelled' ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Analytics Card */}
        <div className="space-y-8">
          <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-indigo-200 relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-all duration-700"></div>
            <h3 className="text-xl font-black mb-6 relative z-10">Revenue Target</h3>
            <div className="mb-8 relative z-10">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-bold opacity-80">Monthly Progress</span>
                <span className="text-sm font-black">75%</span>
              </div>
              <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-white rounded-full shadow-lg"></div>
              </div>
            </div>
            <p className="text-sm font-medium opacity-80 relative z-10 leading-relaxed">
              You are on track to exceed your monthly goal by 15%. Keep up the great work!
            </p>
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 mb-6">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: 'Add User', icon: '👤' },
                { name: 'Reports', icon: '📑' },
                { name: 'Settings', icon: '🛠️' },
                { name: 'Support', icon: '💬' }
              ].map((action, i) => (
                <button key={i} className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-2xl hover:bg-blue-50 hover:text-blue-600 transition-all group">
                  <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">{action.icon}</span>
                  <span className="text-xs font-bold">{action.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
