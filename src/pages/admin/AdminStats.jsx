import React from 'react';
import { TrendingUp, Users, ShoppingBag, DollarSign, ArrowUpRight, ArrowDownRight, Calendar } from 'lucide-react';

const AdminStats = () => {
  const stats = [
    { label: 'Revenue', value: 'Rp 45.2M', growth: '+12.5%', isPositive: true, icon: DollarSign, color: 'bg-green-50 text-green-500' },
    { label: 'Total Users', value: '1,284', growth: '+8.2%', isPositive: true, icon: Users, color: 'bg-blue-50 text-blue-500' },
    { label: 'Active Orders', value: '45', growth: '-2.4%', isPositive: false, icon: ShoppingBag, color: 'bg-delyraa-pink-50 text-delyraa-pink-500' },
    { label: 'Conversion Rate', value: '3.24%', growth: '+1.2%', isPositive: true, icon: TrendingUp, color: 'bg-purple-50 text-purple-500' },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-playfair font-bold text-gray-800">Statistik Mendalam</h2>
          <p className="text-gray-500 mt-1">Analisis performa bisnis Delyraa secara real-time.</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-3 bg-white border border-delyraa-pink-100 rounded-2xl text-sm font-bold text-gray-600 hover:bg-delyraa-pink-50 transition-all shadow-sm">
          <Calendar size={18} />
          <span>Last 30 Days</span>
        </button>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-delyraa-pink-50 shadow-soft group hover:border-delyraa-pink-200 transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div className={`flex items-center space-x-1 text-xs font-bold ${stat.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                <span>{stat.growth}</span>
                {stat.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              </div>
            </div>
            <p className="text-xs font-black uppercase tracking-widest text-gray-400 mb-1">{stat.label}</p>
            <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Visual Analytics Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[3rem] border border-delyraa-pink-50 shadow-soft">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-bold text-gray-800">Sales Overview</h3>
            <div className="flex space-x-2">
              <div className="flex items-center space-x-1"><div className="w-2 h-2 rounded-full bg-delyraa-pink-400"></div><span className="text-[10px] font-bold text-gray-400">Revenue</span></div>
              <div className="flex items-center space-x-1"><div className="w-2 h-2 rounded-full bg-delyraa-lavender-400"></div><span className="text-[10px] font-bold text-gray-400">Orders</span></div>
            </div>
          </div>
          
          <div className="h-64 flex items-end justify-between gap-2 px-2">
            {[65, 45, 75, 55, 85, 40, 95, 60, 70, 50, 80, 65].map((h, i) => (
              <div key={i} className="flex-grow flex flex-col items-center group cursor-pointer">
                <div className="w-full relative">
                  <div 
                    className="w-full bg-delyraa-pink-100 rounded-t-lg group-hover:bg-delyraa-pink-400 transition-all"
                    style={{ height: `${h}%` }}
                  ></div>
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Rp {h * 10}k
                  </div>
                </div>
                <span className="text-[10px] font-bold text-gray-300 mt-4 uppercase">M{i+1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-[3rem] border border-delyraa-pink-50 shadow-soft">
          <h3 className="text-xl font-bold text-gray-800 mb-10">Top Categories</h3>
          <div className="space-y-6">
            {[
              { name: 'Fashion', val: 85, color: 'bg-delyraa-pink-400' },
              { name: 'Skincare', val: 70, color: 'bg-delyraa-lavender-400' },
              { name: 'Makeup', val: 55, color: 'bg-delyraa-peach-400' },
              { name: 'Daily Essentials', val: 40, color: 'bg-gray-200' },
            ].map((c, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-gray-600">
                  <span>{c.name}</span>
                  <span>{c.val}%</span>
                </div>
                <div className="h-3 bg-gray-50 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${c.color} rounded-full transition-all duration-1000`} 
                    style={{ width: `${c.val}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 p-6 bg-delyraa-cream-50 rounded-2xl border border-delyraa-pink-100/50">
            <p className="text-xs text-gray-500 italic">"Fashion remains your strongest category, showing a 15% increase in repeat customers this month."</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminStats;
