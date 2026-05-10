import { useState } from 'react';
import { 
  Search, 
  Filter, 
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Eye,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
  Calendar
} from 'lucide-react';

const initialOrders = [
  { id: '#ORD-7234', customer: 'Sarah Johnson', email: 'sarah@example.com', date: '2024-03-20', amount: 'Rp 450.000', status: 'Processing', method: 'BCA Transfer' },
  { id: '#ORD-7233', customer: 'Emma Wilson', email: 'emma@example.com', date: '2024-03-19', amount: 'Rp 1.200.000', status: 'Shipped', method: 'Credit Card' },
  { id: '#ORD-7232', customer: 'Michael Chen', email: 'mike@example.com', date: '2024-03-18', amount: 'Rp 850.000', status: 'Delivered', method: 'GoPay' },
  { id: '#ORD-7231', customer: 'Amina Ali', email: 'amina@example.com', date: '2024-03-18', amount: 'Rp 275.000', status: 'Cancelled', method: 'BCA Transfer' },
  { id: '#ORD-7230', customer: 'Budi Santoso', email: 'budi@example.com', date: '2024-03-17', amount: 'Rp 150.000', status: 'Delivered', method: 'ShopeePay' },
  { id: '#ORD-7229', customer: 'Jessica Low', email: 'jess@example.com', date: '2024-03-17', amount: 'Rp 540.000', status: 'Processing', method: 'Credit Card' },
];

const AdminOrders = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState('All');

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Processing': return <Clock size={14} />;
      case 'Shipped': return <Truck size={14} />;
      case 'Delivered': return <CheckCircle2 size={14} />;
      case 'Cancelled': return <XCircle size={14} />;
      default: return null;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Processing': return 'bg-blue-50 text-blue-500 border-blue-100';
      case 'Shipped': return 'bg-purple-50 text-purple-500 border-purple-100';
      case 'Delivered': return 'bg-green-50 text-green-500 border-green-100';
      case 'Cancelled': return 'bg-red-50 text-red-500 border-red-100';
      default: return 'bg-gray-50 text-gray-500 border-gray-100';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-playfair font-bold text-gray-800">Manajemen Pesanan</h2>
          <p className="text-gray-500 mt-1">Lacak dan kelola pesanan pelanggan Anda.</p>
        </div>
        <div className="flex bg-white p-1 rounded-2xl border border-delyraa-pink-100">
          {['All', 'Processing', 'Shipped', 'Delivered'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === tab 
                ? 'bg-delyraa-pink-400 text-white shadow-sm' 
                : 'text-gray-500 hover:text-delyraa-pink-400'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] border border-delyraa-pink-50 shadow-soft">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="flex items-center space-x-4 bg-delyraa-cream-50 px-4 py-3 rounded-2xl border border-delyraa-pink-100/50 w-full md:w-96">
            <Search size={18} className="text-gray-400" />
            <input 
              type="text" 
              placeholder="Cari Order ID atau pelanggan..." 
              className="bg-transparent border-none outline-none text-sm w-full font-medium"
            />
          </div>
          
          <button className="flex items-center space-x-2 px-4 py-3 bg-white border border-delyraa-pink-100 rounded-xl text-sm font-bold text-gray-600 hover:bg-delyraa-pink-50 transition-all w-full md:w-auto justify-center">
            <Calendar size={16} />
            <span>Select Date Range</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 text-xs font-bold uppercase tracking-widest border-b border-gray-50">
                <th className="pb-4 px-4 font-bold">Order ID</th>
                <th className="pb-4 px-4 font-bold">Pelanggan</th>
                <th className="pb-4 px-4 font-bold">Tanggal</th>
                <th className="pb-4 px-4 font-bold">Total</th>
                <th className="pb-4 px-4 font-bold">Status</th>
                <th className="pb-4 px-4 font-bold">Metode</th>
                <th className="pb-4 px-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.filter(o => filter === 'All' || o.status === filter).map((order) => (
                <tr key={order.id} className="group hover:bg-delyraa-cream-50/50 transition-colors">
                  <td className="py-5 px-4 font-bold text-sm text-gray-800">{order.id}</td>
                  <td className="py-5 px-4">
                    <div>
                      <p className="text-sm font-bold text-gray-800">{order.customer}</p>
                      <p className="text-xs text-gray-400 font-medium">{order.email}</p>
                    </div>
                  </td>
                  <td className="py-5 px-4 text-sm text-gray-500 font-medium">{order.date}</td>
                  <td className="py-5 px-4 text-sm font-bold text-gray-800">{order.amount}</td>
                  <td className="py-5 px-4">
                    <span className={`flex items-center space-x-1.5 w-fit px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      <span>{order.status}</span>
                    </span>
                  </td>
                  <td className="py-5 px-4 text-xs font-bold text-gray-400">{order.method}</td>
                  <td className="py-5 px-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="p-2 bg-white border border-delyraa-pink-100 text-delyraa-pink-400 rounded-xl hover:bg-delyraa-pink-400 hover:text-white transition-all shadow-sm">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-gray-300 hover:text-gray-600 transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </div>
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

export default AdminOrders;
