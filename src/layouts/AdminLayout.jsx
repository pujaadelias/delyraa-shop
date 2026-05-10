import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  BarChart3, 
  Tag, 
  Settings, 
  LogOut,
  ChevronRight,
  Bell,
  Search
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Produk', path: '/admin/products', icon: Package },
    { name: 'Pesanan', path: '/admin/orders', icon: ShoppingBag },
    { name: 'User', path: '/admin/users', icon: Users },
    { name: 'Statistik', path: '/admin/stats', icon: BarChart3 },
    { name: 'Promo', path: '/admin/promo', icon: Tag },
    { name: 'Pengaturan', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-delyraa-cream-50/50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-delyraa-pink-100 flex flex-col sticky top-0 h-screen">
        <div className="p-8 border-b border-delyraa-pink-50">
          <h1 className="text-2xl font-playfair font-bold text-delyraa-pink-500 tracking-tight">
            Delyraa<span className="text-gray-400 text-sm font-inter font-normal ml-1">Admin</span>
          </h1>
        </div>

        <nav className="flex-grow p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => 
                `flex items-center justify-between px-4 py-3 rounded-2xl transition-all duration-300 group ${
                  isActive 
                  ? 'bg-delyraa-pink-400 text-white shadow-soft-lg' 
                  : 'text-gray-500 hover:bg-delyraa-pink-50 hover:text-delyraa-pink-500'
                }`
              }
            >
              <div className="flex items-center space-x-3">
                <item.icon size={20} className="group-hover:scale-110 transition-transform" />
                <span className="font-medium">{item.name}</span>
              </div>
              <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-delyraa-pink-50">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-red-400 hover:bg-red-50 transition-all duration-300 group"
          >
            <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-grow flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-delyraa-pink-50 px-8 flex items-center justify-between z-10">
          <div className="flex items-center space-x-4 bg-delyraa-cream-50 px-4 py-2 rounded-2xl border border-delyraa-pink-100/50 w-96">
            <Search size={18} className="text-gray-400" />
            <input 
              type="text" 
              placeholder="Cari sesuatu..." 
              className="bg-transparent border-none outline-none text-sm w-full"
            />
          </div>

          <div className="flex items-center space-x-6">
            <button className="relative p-2 text-gray-400 hover:text-delyraa-pink-400 transition-colors">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-delyraa-pink-400 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="flex items-center space-x-3 border-l border-delyraa-pink-100 pl-6">
              <div className="text-right">
                <p className="text-sm font-bold text-gray-800">{user?.name || 'Admin'}</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Store Manager</p>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-delyraa-pink-100 flex items-center justify-center text-delyraa-pink-500 font-bold shadow-soft">
                {user?.name?.charAt(0) || 'A'}
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-grow overflow-y-auto p-8 custom-scrollbar">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
