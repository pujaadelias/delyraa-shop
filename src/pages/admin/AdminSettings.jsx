import React from 'react';
import { Store, Truck, ShieldCheck, Bell, CreditCard, Globe, Save, HelpCircle } from 'lucide-react';

const AdminSettings = () => {
  const settingSections = [
    { title: 'Store Profile', desc: 'Manage your store name, logo, and contact info.', icon: Store },
    { title: 'Shipping & Delivery', desc: 'Set up shipping zones, rates, and providers.', icon: Truck },
    { title: 'Payments', desc: 'Configure payment gateways and bank accounts.', icon: CreditCard },
    { title: 'Security', desc: 'Password, two-factor authentication, and API keys.', icon: ShieldCheck },
    { title: 'Notifications', desc: 'Email alerts for new orders and inventory.', icon: Bell },
    { title: 'Language & Currency', desc: 'Change display language and store currency.', icon: Globe },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-playfair font-bold text-gray-800">Pengaturan Toko</h2>
          <p className="text-gray-500 mt-1">Konfigurasi profil toko dan preferensi sistem Delyraa.</p>
        </div>
        <button className="flex items-center space-x-2 px-8 py-4 bg-delyraa-pink-400 text-white rounded-2xl font-bold shadow-soft hover:scale-105 active:scale-95 transition-all">
          <Save size={20} />
          <span>Simpan Semua</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {settingSections.map((section, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-delyraa-pink-50 shadow-soft hover:border-delyraa-pink-200 transition-all cursor-pointer group">
            <div className="w-14 h-14 bg-delyraa-cream-50 text-delyraa-pink-400 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-delyraa-pink-400 group-hover:text-white transition-all shadow-inner">
              <section.icon size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{section.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">{section.desc}</p>
            <div className="flex items-center text-xs font-bold text-delyraa-pink-400 group-hover:translate-x-2 transition-transform">
              <span>Configure Now</span>
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-delyraa-cream-50 p-10 rounded-[3rem] border border-delyraa-pink-100/50 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center space-x-6 text-center md:text-left">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-delyraa-pink-400 shadow-soft">
            <HelpCircle size={32} />
          </div>
          <div>
            <h4 className="text-lg font-bold text-gray-800">Need help with configuration?</h4>
            <p className="text-sm text-gray-500">Check our documentation or contact Delyraa developer support.</p>
          </div>
        </div>
        <button className="px-8 py-4 bg-white text-gray-600 rounded-2xl font-bold border border-delyraa-pink-100 hover:bg-delyraa-pink-50 transition-all shadow-sm">
          Visit Help Center
        </button>
      </div>
    </div>
  );
};

export default AdminSettings;
