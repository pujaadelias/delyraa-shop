import React from 'react';
import { Tag, Plus, Trash2, Edit3, Calendar, Percent, Ticket } from 'lucide-react';

const AdminPromo = () => {
  const promos = [
    { id: 1, name: 'Welcome New User', code: 'DELYRAA10', type: 'Discount', value: '10%', usage: '124', status: 'Active', expiry: '2024-12-31' },
    { id: 2, name: 'Ramadan Special', code: 'BERKAH30', type: 'Discount', value: '30%', usage: '56', status: 'Active', expiry: '2024-04-15' },
    { id: 3, name: 'Free Shipping Jakarta', code: 'FREEJKT', type: 'Shipping', value: '100%', usage: '890', status: 'Active', expiry: 'Permanent' },
    { id: 4, name: 'Flash Sale Skincare', code: 'GLOW50', type: 'Voucher', value: 'Rp 50.000', usage: '12', status: 'Inactive', expiry: '2024-03-01' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-playfair font-bold text-gray-800">Promo & Voucher</h2>
          <p className="text-gray-500 mt-1">Kelola diskon dan kampanye pemasaran toko Anda.</p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-4 bg-delyraa-pink-400 text-white rounded-2xl font-bold shadow-soft hover:scale-105 active:scale-95 transition-all">
          <Plus size={20} />
          <span>Buat Promo Baru</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-delyraa-pink-50 shadow-soft flex items-center space-x-4">
          <div className="p-3 bg-delyraa-pink-50 text-delyraa-pink-500 rounded-2xl"><Ticket size={24} /></div>
          <div><p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Promos</p><h3 className="text-xl font-bold">12</h3></div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-delyraa-pink-50 shadow-soft flex items-center space-x-4">
          <div className="p-3 bg-green-50 text-green-500 rounded-2xl"><Percent size={24} /></div>
          <div><p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Redeemed Today</p><h3 className="text-xl font-bold">45</h3></div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] border border-delyraa-pink-50 shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 text-xs font-bold uppercase tracking-widest border-b border-gray-50">
                <th className="pb-4 px-4 font-bold">Nama Promo</th>
                <th className="pb-4 px-4 font-bold">Kode</th>
                <th className="pb-4 px-4 font-bold">Value</th>
                <th className="pb-4 px-4 font-bold">Pemakaian</th>
                <th className="pb-4 px-4 font-bold">Expiry</th>
                <th className="pb-4 px-4 font-bold">Status</th>
                <th className="pb-4 px-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {promos.map((promo) => (
                <tr key={promo.id} className="group hover:bg-delyraa-cream-50/50 transition-colors">
                  <td className="py-5 px-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-delyraa-cream-100 rounded-xl flex items-center justify-center text-delyraa-pink-400">
                        <Tag size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{promo.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{promo.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-5 px-4">
                    <span className="px-3 py-1 bg-gray-900 text-white rounded-lg text-xs font-mono font-bold">{promo.code}</span>
                  </td>
                  <td className="py-5 px-4 font-bold text-sm text-gray-800">{promo.value}</td>
                  <td className="py-5 px-4 text-sm font-medium text-gray-500">{promo.usage} kali</td>
                  <td className="py-5 px-4">
                    <div className="flex items-center space-x-2 text-xs text-gray-400">
                      <Calendar size={12} />
                      <span>{promo.expiry}</span>
                    </div>
                  </td>
                  <td className="py-5 px-4">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-tighter ${
                      promo.status === 'Active' ? 'bg-green-100 text-green-500' : 'bg-gray-100 text-gray-400'
                    }`}>
                      {promo.status}
                    </span>
                  </td>
                  <td className="py-5 px-4 text-right">
                    <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-gray-400 hover:text-delyraa-pink-500 transition-colors"><Edit3 size={16} /></button>
                      <button className="p-2 text-gray-400 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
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

export default AdminPromo;
