import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, ShoppingBag, ShoppingCart, Users, Settings, 
  Plus, Search, Edit2, Trash2, TrendingUp, Package, 
  CheckCircle2, Clock, AlertCircle, Image as ImageIcon, 
  MoreVertical, Download, Filter, ChevronRight, X
} from 'lucide-react';
import productsData from '../data/products.json';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [products, setProducts] = useState(Object.values(productsData).flat());
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Stats Data
  const stats = [
    { title: 'Total Sales', value: 'Rp 45.2M', growth: '+12.5%', icon: TrendingUp, color: 'bg-delyraa-pink-100', text: 'text-delyraa-pink-500' },
    { title: 'Orders', value: '1,284', growth: '+8.2%', icon: ShoppingCart, color: 'bg-delyraa-lavender-100', text: 'text-delyraa-lavender-500' },
    { title: 'Products', value: products.length.toString(), growth: '0.0%', icon: ShoppingBag, color: 'bg-delyraa-peach-100', text: 'text-delyraa-peach-500' },
    { title: 'Customers', value: '842', growth: '+5.4%', icon: Users, color: 'bg-delyraa-cream-100', text: 'text-delyraa-cream-500' },
  ];

  // Mock Orders
  const [orders, setOrders] = useState([
    { id: 'ORD-7721', customer: 'Sarah Johnson', date: 'Oct 25, 2024', total: 1250000, status: 'Delivered', items: 3 },
    { id: 'ORD-7722', customer: 'Michael Chen', date: 'Oct 24, 2024', total: 850000, status: 'Shipped', items: 2 },
    { id: 'ORD-7723', customer: 'Emily Davis', date: 'Oct 24, 2024', total: 450000, status: 'Pending', items: 1 },
    { id: 'ORD-7724', customer: 'Jessica Alba', date: 'Oct 23, 2024', total: 2150000, status: 'Pending', items: 5 },
  ]);

  // CRUD Actions
  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const productData = {
      id: editingProduct ? editingProduct.id : `PRD-${Date.now()}`,
      name: formData.get('name'),
      brand: formData.get('brand'),
      price: parseInt(formData.get('price')),
      stock: parseInt(formData.get('stock')),
      category: formData.get('category'),
      image: editingProduct ? editingProduct.image : 'https://images.unsplash.com/photo-1560343060-c142ba367798?auto=format&fit=crop&q=80&w=800',
      rating: editingProduct ? editingProduct.rating : 4.5,
    };

    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? productData : p));
    } else {
      setProducts([productData, ...products]);
    }
    setShowProductModal(false);
    setEditingProduct(null);
  };

  const updateOrderStatus = (id, newStatus) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  return (
    <div className="flex min-h-screen bg-delyraa-cream-50/20">
      
      {/* Sidebar - Hidden on mobile, fixed on desktop */}
      <div className="hidden lg:flex w-72 bg-white border-r border-gray-100 flex-col sticky top-20 h-[calc(100vh-5rem)]">
        <div className="p-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-8">Main Menu</p>
          <nav className="space-y-2">
            {[
              { id: 'overview', label: 'Overview', icon: LayoutDashboard },
              { id: 'products', label: 'Products', icon: ShoppingBag },
              { id: 'orders', label: 'Orders', icon: ShoppingCart },
              { id: 'customers', label: 'Customers', icon: Users },
              { id: 'settings', label: 'Settings', icon: Settings },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-4 p-4 rounded-2xl transition-all font-bold text-sm ${
                  activeTab === item.id 
                  ? 'bg-delyraa-pink-400 text-white shadow-md' 
                  : 'text-gray-500 hover:bg-delyraa-pink-50 hover:text-delyraa-pink-400'
                }`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        
        <div className="mt-auto p-8 border-t border-gray-100">
          <div className="bg-delyraa-pink-50 rounded-2xl p-4 flex items-center space-x-3">
            <div className="w-10 h-10 bg-delyraa-pink-400 rounded-full flex items-center justify-center text-white font-bold">A</div>
            <div>
              <p className="text-xs font-bold text-gray-900">Admin Delyraa</p>
              <p className="text-[10px] text-gray-500">Super Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow p-4 md:p-8 lg:p-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-playfair capitalize">{activeTab} Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Welcome back, here's what's happening today.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" placeholder="Search..." 
                className="pl-10 pr-4 py-2.5 bg-white border border-gray-100 rounded-xl focus:ring-2 focus:ring-delyraa-pink-200 outline-none w-full md:w-64"
                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {activeTab === 'products' && (
              <button 
                onClick={() => { setEditingProduct(null); setShowProductModal(true); }}
                className="bg-delyraa-pink-400 text-white p-2.5 rounded-xl shadow-soft hover:bg-delyraa-pink-500 transition-colors"
              >
                <Plus size={24} />
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Sub-Views */}
        <AnimatePresence mode="wait">
          
          {activeTab === 'overview' && (
            <motion.div 
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                  <div key={stat.title} className="bg-white p-8 rounded-[2.5rem] shadow-soft flex items-center justify-between group hover:shadow-soft-lg transition-all border border-transparent hover:border-delyraa-pink-50">
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.title}</p>
                      <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                      <span className="text-[10px] font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded-full">{stat.growth}</span>
                    </div>
                    <div className={`${stat.color} ${stat.text} w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <stat.icon size={28} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Orders Table Mini */}
              <div className="bg-white rounded-[3rem] p-8 shadow-soft border border-gray-50">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-gray-900">Recent Transactions</h3>
                  <button className="text-xs font-bold text-delyraa-pink-400 flex items-center space-x-1">
                    <span>View All</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-gray-50">
                        <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Order ID</th>
                        <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Customer</th>
                        <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Amount</th>
                        <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {orders.slice(0, 4).map(order => (
                        <tr key={order.id} className="hover:bg-delyraa-cream-50/30 transition-colors">
                          <td className="py-4 font-bold text-sm text-gray-700">{order.id}</td>
                          <td className="py-4 font-medium text-sm text-gray-600">{order.customer}</td>
                          <td className="py-4 font-bold text-sm text-delyraa-pink-500">Rp {order.total.toLocaleString()}</td>
                          <td className="py-4">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                              order.status === 'Delivered' ? 'bg-green-100 text-green-500' : 
                              order.status === 'Shipped' ? 'bg-blue-100 text-blue-500' : 'bg-yellow-100 text-yellow-500'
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
            </motion.div>
          )}

          {activeTab === 'products' && (
            <motion.div 
              key="products"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[3rem] p-8 shadow-soft border border-gray-50"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-50">
                      <th className="pb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Product</th>
                      <th className="pb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Category</th>
                      <th className="pb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Price</th>
                      <th className="pb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Stock</th>
                      <th className="pb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).map(product => (
                      <tr key={product.id} className="group">
                        <td className="py-5">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-delyraa-cream-100 rounded-xl overflow-hidden flex-shrink-0">
                              <img src={product.image} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <p className="font-bold text-sm text-gray-900">{product.name}</p>
                              <p className="text-[10px] text-gray-400 uppercase font-bold">{product.brand}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-5 text-sm text-gray-600 font-medium capitalize">{product.category}</td>
                        <td className="py-5 font-bold text-sm text-delyraa-pink-500">Rp {product.price.toLocaleString()}</td>
                        <td className="py-5">
                          <div className="flex items-center space-x-2">
                            <span className={`w-2 h-2 rounded-full ${product.stock > 10 ? 'bg-green-400' : 'bg-red-400'}`}></span>
                            <span className="text-sm font-bold text-gray-700">{product.stock}</span>
                          </div>
                        </td>
                        <td className="py-5">
                          <div className="flex items-center space-x-2">
                            <button 
                              onClick={() => { setEditingProduct(product); setShowProductModal(true); }}
                              className="p-2 text-gray-400 hover:text-blue-500 bg-gray-50 rounded-lg transition-colors"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button 
                              onClick={() => handleDeleteProduct(product.id)}
                              className="p-2 text-gray-400 hover:text-red-500 bg-gray-50 rounded-lg transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'orders' && (
            <motion.div 
              key="orders"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[3rem] p-8 shadow-soft"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-50">
                      <th className="pb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Order ID</th>
                      <th className="pb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Date</th>
                      <th className="pb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Customer</th>
                      <th className="pb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Total</th>
                      <th className="pb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {orders.map(order => (
                      <tr key={order.id}>
                        <td className="py-6 font-bold text-sm text-gray-900">{order.id}</td>
                        <td className="py-6 text-sm text-gray-500">{order.date}</td>
                        <td className="py-6 text-sm font-medium text-gray-700">{order.customer}</td>
                        <td className="py-6 font-bold text-delyraa-pink-500">Rp {order.total.toLocaleString()}</td>
                        <td className="py-6">
                          <select 
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            className={`text-[10px] font-bold uppercase rounded-full px-4 py-1.5 border-none outline-none cursor-pointer ${
                              order.status === 'Delivered' ? 'bg-green-100 text-green-500' : 
                              order.status === 'Shipped' ? 'bg-blue-100 text-blue-500' : 'bg-yellow-100 text-yellow-500'
                            }`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* Product Modal (Add/Edit) */}
        <AnimatePresence>
          {showProductModal && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
                onClick={() => setShowProductModal(false)}
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-white w-full max-w-2xl rounded-[3rem] p-8 md:p-12 shadow-2xl overflow-y-auto max-h-[90vh]"
              >
                <div className="flex justify-between items-center mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 font-playfair">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                  <button onClick={() => setShowProductModal(false)} className="p-2 hover:bg-gray-50 rounded-full">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleSaveProduct} className="space-y-8">
                  {/* Image Upload Mock */}
                  <div className="flex flex-col items-center justify-center border-2 border-dashed border-delyraa-pink-200 rounded-[2rem] p-10 bg-delyraa-pink-50/30 group cursor-pointer hover:bg-delyraa-pink-50 transition-colors">
                    <ImageIcon className="text-delyraa-pink-400 mb-2 group-hover:scale-110 transition-transform" size={48} />
                    <p className="text-sm font-bold text-delyraa-pink-500 uppercase tracking-widest">Upload Product Image</p>
                    <p className="text-[10px] text-gray-400 mt-1">Recommended: 800 x 1000px</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-2">Product Name</label>
                      <input 
                        name="name" required defaultValue={editingProduct?.name}
                        className="w-full p-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-2">Brand</label>
                      <input 
                        name="brand" required defaultValue={editingProduct?.brand}
                        className="w-full p-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-2">Price (IDR)</label>
                      <input 
                        name="price" type="number" required defaultValue={editingProduct?.price}
                        className="w-full p-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-2">Stock</label>
                      <input 
                        name="stock" type="number" required defaultValue={editingProduct?.stock}
                        className="w-full p-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-2">Category</label>
                      <select 
                        name="category" defaultValue={editingProduct?.category || 'fashion'}
                        className="w-full p-4 bg-delyraa-cream-100 rounded-2xl outline-none focus:ring-2 focus:ring-delyraa-pink-200"
                      >
                        <option value="fashion">Fashion</option>
                        <option value="makeup">Makeup</option>
                        <option value="skincare">Skincare</option>
                        <option value="haircare">Haircare</option>
                        <option value="bodycare">Bodycare</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full btn-primary py-5 text-lg font-bold shadow-lg"
                  >
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default AdminDashboard;
