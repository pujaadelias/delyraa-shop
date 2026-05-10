import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { User, Package, Heart, LogOut, MapPin, Phone, Mail, Edit3, Save, ChevronRight, LayoutDashboard, ShoppingCart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ShopContext } from '../App';
import { Link, useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout, updateProfile } = useAuth();
  const { wishlistItems } = useContext(ShopContext);
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...user });
  const navigate = useNavigate();

  if (!user) {
    return null; // Handled by ProtectedRoute but extra safety
  }

  const handleSave = () => {
    updateProfile(editData);
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const orders = [
    { id: 'DL-98231', date: 'Oct 24, 2024', status: 'Delivered', total: 450000, items: 3 },
    { id: 'DL-98102', date: 'Sep 12, 2024', status: 'Delivered', total: 125000, items: 1 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Sidebar */}
        <div className="lg:w-80 shrink-0">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-soft border border-delyraa-pink-50 space-y-8 sticky top-24">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-delyraa-pink-100 rounded-full flex items-center justify-center text-delyraa-pink-500 text-3xl font-bold mb-4 border-4 border-white shadow-soft">
                {user.name.charAt(0)}
              </div>
              <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
              <span className="px-3 py-1 bg-delyraa-pink-50 text-delyraa-pink-400 rounded-full text-[10px] font-bold uppercase tracking-widest mt-2">
                {user.role} Account
              </span>
            </div>

            <nav className="space-y-2">
              <button 
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center space-x-3 p-4 rounded-2xl transition-all ${activeTab === 'profile' ? 'bg-delyraa-pink-400 text-white shadow-md' : 'text-gray-500 hover:bg-delyraa-pink-50'}`}
              >
                <User size={20} />
                <span className="font-bold">My Profile</span>
              </button>
              <button 
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center space-x-3 p-4 rounded-2xl transition-all ${activeTab === 'orders' ? 'bg-delyraa-pink-400 text-white shadow-md' : 'text-gray-500 hover:bg-delyraa-pink-50'}`}
              >
                <Package size={20} />
                <span className="font-bold">Order History</span>
              </button>
              
              <Link 
                to="/wishlist"
                className="w-full flex items-center space-x-3 p-4 rounded-2xl text-gray-500 hover:bg-delyraa-pink-50 transition-all"
              >
                <Heart size={20} />
                <span className="font-bold">Wishlist</span>
              </Link>

              <Link 
                to="/cart"
                className="w-full flex items-center space-x-3 p-4 rounded-2xl text-gray-500 hover:bg-delyraa-pink-50 transition-all"
              >
                <ShoppingCart size={20} />
                <span className="font-bold">My Cart</span>
              </Link>

              {user.role === 'admin' && (
                <Link 
                  to="/admin/dashboard"
                  className="w-full flex items-center space-x-3 p-4 rounded-2xl text-delyraa-pink-500 bg-delyraa-pink-50 hover:bg-delyraa-pink-100 transition-all border border-delyraa-pink-200 mt-4"
                >
                  <LayoutDashboard size={20} />
                  <span className="font-bold">Admin Dashboard</span>
                </Link>
              )}

              <div className="pt-4 mt-4 border-t border-gray-100">
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 p-4 rounded-2xl text-red-400 hover:bg-red-50 transition-all"
                >
                  <LogOut size={20} />
                  <span className="font-bold">Logout</span>
                </button>
              </div>
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="flex-grow">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-[3rem] p-8 md:p-12 shadow-soft border border-delyraa-pink-50 h-full"
          >
            {activeTab === 'profile' && (
              <div className="space-y-10">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold text-gray-900 font-playfair">Account Settings</h3>
                  <button 
                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                    className="flex items-center space-x-2 text-delyraa-pink-500 font-bold hover:scale-105 transition-all"
                  >
                    {isEditing ? <><Save size={18} /><span>Save Changes</span></> : <><Edit3 size={18} /><span>Edit Profile</span></>}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                    {isEditing ? (
                      <input 
                        type="text" className="w-full p-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200" 
                        value={editData.name} onChange={e => setEditData({...editData, name: e.target.value})} 
                      />
                    ) : (
                      <div className="flex items-center space-x-3 text-gray-700 font-medium p-1">
                        <User size={18} className="text-delyraa-pink-300" />
                        <span>{user.name}</span>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                    <div className="flex items-center space-x-3 text-gray-700 font-medium p-1">
                      <Mail size={18} className="text-delyraa-pink-300" />
                      <span>{user.email}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Phone Number</label>
                    {isEditing ? (
                      <input 
                        type="text" className="w-full p-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200" 
                        value={editData.phone} onChange={e => setEditData({...editData, phone: e.target.value})} 
                      />
                    ) : (
                      <div className="flex items-center space-x-3 text-gray-700 font-medium p-1">
                        <Phone size={18} className="text-delyraa-pink-300" />
                        <span>{user.phone}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-8 border-t border-gray-100">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Delivery Address</label>
                  {isEditing ? (
                    <textarea 
                      className="w-full p-4 bg-delyraa-cream-100 rounded-2xl outline-none mt-4 h-32 focus:ring-2 focus:ring-delyraa-pink-200 transition-all" 
                      value={editData.address} onChange={e => setEditData({...editData, address: e.target.value})} 
                    />
                  ) : (
                    <div className="flex items-start space-x-3 text-gray-700 font-medium mt-4 p-1">
                      <MapPin size={18} className="text-delyraa-pink-300 mt-1" />
                      <div>
                        <p>{user.address}</p>
                        <p className="text-[10px] text-gray-400 mt-2 font-mono bg-delyraa-cream-50 px-2 py-1 rounded-lg inline-block">Coord: {user.location?.lat.toFixed(4)}, {user.location?.lng.toFixed(4)}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-10">
                <h3 className="text-2xl font-bold text-gray-900 font-playfair">Order History</h3>
                <div className="space-y-4">
                  {orders.map(order => (
                    <div key={order.id} className="p-6 rounded-[2rem] border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6 hover:bg-delyraa-pink-50/30 transition-all duration-300 group">
                      <div className="flex items-center space-x-6">
                        <div className="w-14 h-14 bg-delyraa-cream-100 rounded-2xl flex items-center justify-center text-delyraa-pink-400 group-hover:scale-110 transition-transform">
                          <Package size={24} />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{order.id}</p>
                          <p className="text-xs text-gray-400 font-medium">{order.date} • {order.items} items</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-8">
                        <div className="text-right">
                          <p className="font-bold text-delyraa-pink-500">Rp {order.total.toLocaleString()}</p>
                          <span className="px-3 py-1 bg-green-100 text-green-500 rounded-full text-[10px] font-bold uppercase tracking-widest border border-green-200">
                            {order.status}
                          </span>
                        </div>
                        <button className="p-2 text-gray-300 hover:text-delyraa-pink-400 transition-colors">
                          <ChevronRight />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

