import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ShieldCheck, 
  Users, 
  Building2, 
  Layers, 
  UserSquare2,
  CreditCard, 
  FileText, 
  ArrowLeft
} from 'lucide-react';

const AdminSidebar = () => {
  const { currentUser, userData } = useAuth();
  
  const menuItems = [
    { name: 'Admin Overview', path: '/admin', icon: ShieldCheck, end: true },
    { name: 'User Management', path: '/admin/users', icon: UserSquare2 },
    { name: 'Global Buildings', path: '/admin/buildings', icon: Building2 },
    { name: 'Global Units', path: '/admin/units', icon: Layers },
    { name: 'Global Tenants', path: '/admin/tenants', icon: Users },
    { name: 'Global Payments', path: '/admin/payments', icon: CreditCard },
    { name: 'Global Bills & Taxes', path: '/admin/bills', icon: FileText },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-[240px] flex-col border-r border-neutral-200 bg-white text-neutral-950 md:flex">
      {/* Branding */}
      <div className="p-6 block">
        <div className="flex items-center gap-2">
          <ShieldCheck className="text-neutral-800" size={24} />
          <h1 className="text-xl font-bold tracking-tight text-neutral-950">
            Admin<span className="text-neutral-500">Panel</span>
          </h1>
        </div>
        <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
          VeeduLedger Centralized Management
        </p>
      </div>

      {/* Navigation */}
      <nav aria-label="Admin navigation" className="min-h-0 flex-1 space-y-1 overflow-y-auto px-4 py-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end={item.end}
            className={({ isActive }) => `
              group flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-900
              ${isActive
                ? 'bg-neutral-950 text-white'
                : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950'}
            `}
          >
            <item.icon size={20} className="shrink-0" aria-hidden="true" />
            <span className="text-sm font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Back to User View */}
      <div className="px-4 py-4">
        <Link
          to="/dashboard"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
        >
          <ArrowLeft size={20} />
          <span>User Dashboard</span>
        </Link>
      </div>

      {/* User Info */}
      <div className="border-t border-neutral-200 p-4">
        <div className="flex min-w-0 items-center gap-3 px-2 py-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-xs font-bold text-white">
            {currentUser?.email?.charAt(0).toUpperCase() || 'A'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-neutral-900">
              {userData?.email?.split('@')[0] || 'Admin'}
            </p>
            <p className="truncate text-[10px] text-neutral-500">{userData?.role?.toUpperCase()}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
