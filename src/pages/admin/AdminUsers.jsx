import React, { useState } from 'react';
import { Search, UserPlus, Mail, Phone, MapPin, MoreVertical, Shield, User as UserIcon } from 'lucide-react';

const AdminUsers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const users = [
    { id: 1, name: 'Sarah Johnson', email: 'sarah@example.com', phone: '+62 812 3456 7890', role: 'Customer', joinDate: '2024-01-15', status: 'Active' },
    { id: 2, name: 'Emma Wilson', email: 'emma@example.com', phone: '+62 813 4567 8901', role: 'Customer', joinDate: '2024-02-10', status: 'Active' },
    { id: 3, name: 'Admin Delyraa', email: 'admin@delyraa.com', phone: '+62 811 2222 3333', role: 'Admin', joinDate: '2023-12-01', status: 'Active' },
    { id: 4, name: 'Michael Chen', email: 'mike@example.com', phone: '+62 815 6789 0123', role: 'Customer', joinDate: '2024-03-05', status: 'Inactive' },
    { id: 5, name: 'Jessica Low', email: 'jess@example.com', phone: '+62 817 8901 2345', role: 'Customer', joinDate: '2024-03-12', status: 'Active' },
  ];

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-playfair font-bold text-gray-800">Manajemen User</h2>
          <p className="text-gray-500 mt-1">Kelola data pelanggan dan hak akses tim Anda.</p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-4 bg-delyraa-pink-400 text-white rounded-2xl font-bold shadow-soft hover:scale-105 active:scale-95 transition-all">
          <UserPlus size={20} />
          <span>Tambah User</span>
        </button>
      </div>

      <div className="bg-white p-6 rounded-[2.5rem] border border-delyraa-pink-50 shadow-soft">
        <div className="flex items-center space-x-4 bg-delyraa-cream-50 px-4 py-3 rounded-2xl border border-delyraa-pink-100/50 w-full md:w-96 mb-8">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Cari nama atau email..." 
            className="bg-transparent border-none outline-none text-sm w-full font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 text-xs font-bold uppercase tracking-widest border-b border-gray-50">
                <th className="pb-4 px-4 font-bold">User</th>
                <th className="pb-4 px-4 font-bold">Kontak</th>
                <th className="pb-4 px-4 font-bold">Role</th>
                <th className="pb-4 px-4 font-bold">Tanggal Gabung</th>
                <th className="pb-4 px-4 font-bold">Status</th>
                <th className="pb-4 px-4 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="group hover:bg-delyraa-cream-50/50 transition-colors">
                  <td className="py-5 px-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-delyraa-pink-100 rounded-full flex items-center justify-center text-delyraa-pink-500 font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{user.name}</p>
                        <p className="text-xs text-gray-400 font-medium">ID: USR-00{user.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-5 px-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-xs text-gray-600">
                        <Mail size={12} className="text-gray-300" />
                        <span>{user.email}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-gray-600">
                        <Phone size={12} className="text-gray-300" />
                        <span>{user.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-5 px-4">
                    <span className={`flex items-center space-x-1.5 w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                      user.role === 'Admin' ? 'bg-delyraa-pink-50 text-delyraa-pink-500 border-delyraa-pink-100' : 'bg-gray-50 text-gray-500 border-gray-100'
                    }`}>
                      {user.role === 'Admin' ? <Shield size={10} /> : <UserIcon size={10} />}
                      <span>{user.role}</span>
                    </span>
                  </td>
                  <td className="py-5 px-4 text-xs font-medium text-gray-500">{user.joinDate}</td>
                  <td className="py-5 px-4">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-tighter ${
                      user.status === 'Active' ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-5 px-4 text-right">
                    <button className="p-2 text-gray-300 hover:text-gray-600 transition-colors">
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

export default AdminUsers;
