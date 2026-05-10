import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const data = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 2000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

const bestSellers = [
  { id: 1, name: 'Rose Petal Face Cream', sales: 145, growth: 12, color: '#f87191' },
  { id: 2, name: 'Lavender Sleep Mask', sales: 120, growth: 8, color: '#a78bfa' },
  { id: 3, name: 'Peach Glow Serum', sales: 98, growth: -5, color: '#f6ad55' },
  { id: 4, name: 'Silk Pillow Case', sales: 86, growth: 15, color: '#ffb7c5' },
];

const recentOrders = [
  { id: '#ORD-7234', customer: 'Sarah Johnson', date: '2 mins ago', amount: 'Rp 450.000', status: 'Processing' },
  { id: '#ORD-7233', customer: 'Emma Wilson', date: '15 mins ago', amount: 'Rp 1.200.000', status: 'Shipped' },
  { id: '#ORD-7232', customer: 'Michael Chen', date: '1 hour ago', amount: 'Rp 850.000', status: 'Delivered' },
  { id: '#ORD-7231', customer: 'Amina Ali', date: '3 hours ago', amount: 'Rp 275.000', status: 'Cancelled' },
];

const StatCard = ({ title, value, icon: Icon, trend, trendValue, colorClass }) => (
  <div className="bg-white p-6 rounded-[2.5rem] border border-delyraa-pink-50 shadow-soft hover:shadow-soft-lg transition-all duration-300">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-4 rounded-2xl ${colorClass} text-white shadow-md`}>
        <Icon size={24} />
      </div>
      <button className="text-gray-300 hover:text-gray-600 transition-colors">
        <MoreVertical size={20} />
      </button>
    </div>
    <div>
      <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
      <div className="flex items-center mt-2">
        <span className={`flex items-center text-xs font-bold ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
          {trend === 'up' ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
          {trendValue}
        </span>
        <span className="text-xs text-gray-400 ml-2">since last week</span>
      </div>
    </div>
  </div>
);

const AdminDashboard = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-playfair font-bold text-gray-800">Dashboard Overview</h2>
          <p className="text-gray-500 mt-1">Welcome back, manager! Here's what's happening today.</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-6 py-3 bg-white border border-delyraa-pink-100 rounded-2xl text-sm font-bold text-gray-600 hover:bg-delyraa-pink-50 transition-all">
            Download Report
          </button>
          <button className="px-6 py-3 bg-delyraa-pink-400 text-white rounded-2xl text-sm font-bold shadow-soft hover:scale-105 active:scale-95 transition-all">
            Manage Shop
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Penjualan" 
          value="Rp 45.2M" 
          icon={DollarSign} 
          trend="up" 
          trendValue="+12.5%" 
          colorClass="bg-delyraa-pink-400"
        />
        <StatCard 
          title="Total Pesanan" 
          value="1,248" 
          icon={ShoppingBag} 
          trend="up" 
          trendValue="+5.2%" 
          colorClass="bg-delyraa-lavender-400"
        />
        <StatCard 
          title="Total User" 
          value="856" 
          icon={Users} 
          trend="up" 
          trendValue="+18.4%" 
          colorClass="bg-delyraa-peach-400"
        />
        <StatCard 
          title="Avg. Order Value" 
          value="Rp 362k" 
          icon={TrendingUp} 
          trend="down" 
          trendValue="-2.1%" 
          colorClass="bg-emerald-400"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] border border-delyraa-pink-50 shadow-soft">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold text-gray-800">Grafik Penjualan</h3>
            <select className="bg-delyraa-cream-50 border-none outline-none text-xs font-bold text-gray-500 p-2 rounded-xl">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f87191" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f87191" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#9ca3af', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#9ca3af', fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '20px', 
                    border: 'none', 
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    padding: '12px'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#f87191" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorSales)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Best Sellers */}
        <div className="bg-white p-8 rounded-[3rem] border border-delyraa-pink-50 shadow-soft">
          <h3 className="text-xl font-bold text-gray-800 mb-8">Produk Terlaris</h3>
          <div className="space-y-6">
            {bestSellers.map((product) => (
              <div key={product.id} className="group">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-gray-700">{product.name}</span>
                  <span className="text-xs font-bold text-gray-400">{product.sales} sold</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full group-hover:opacity-80 transition-all duration-1000"
                    style={{ 
                      width: `${(product.sales / 150) * 100}%`,
                      backgroundColor: product.color
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-4 bg-delyraa-cream-50 text-delyraa-pink-400 rounded-2xl text-sm font-bold hover:bg-delyraa-pink-50 transition-colors">
            View All Inventory
          </button>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white p-8 rounded-[3rem] border border-delyraa-pink-50 shadow-soft">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-xl font-bold text-gray-800">Pesanan Terbaru</h3>
          <button className="text-sm font-bold text-delyraa-pink-400 hover:underline">Lihat Semua</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 text-xs font-bold uppercase tracking-widest border-b border-gray-50">
                <th className="pb-4 px-4 font-bold">Order ID</th>
                <th className="pb-4 px-4 font-bold">Customer</th>
                <th className="pb-4 px-4 font-bold">Date</th>
                <th className="pb-4 px-4 font-bold">Amount</th>
                <th className="pb-4 px-4 font-bold">Status</th>
                <th className="pb-4 px-4 font-bold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentOrders.map((order) => (
                <tr key={order.id} className="group hover:bg-delyraa-cream-50/50 transition-colors">
                  <td className="py-4 px-4 font-bold text-sm text-gray-800">{order.id}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-delyraa-pink-50 flex items-center justify-center text-delyraa-pink-400 font-bold text-xs">
                        {order.customer.charAt(0)}
                      </div>
                      <span className="text-sm font-medium text-gray-700">{order.customer}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-500">{order.date}</td>
                  <td className="py-4 px-4 text-sm font-bold text-gray-800">{order.amount}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-600' :
                      order.status === 'Processing' ? 'bg-blue-100 text-blue-600' :
                      order.status === 'Shipped' ? 'bg-purple-100 text-purple-600' :
                      'bg-red-100 text-red-600'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button className="p-2 text-gray-300 hover:text-delyraa-pink-400 transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
