import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Building2, 
  Layers, 
  Users, 
  CreditCard, 
  FileText, 
  Receipt, 
  Settings,
  LayoutGrid,
  ShieldCheck
} from 'lucide-react';

const Sidebar = () => {
  const { currentUser, userData } = useAuth();
  const ownerMenuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, end: true },
    { name: 'Buildings', path: '/buildings', icon: Building2 },
    { name: 'Units', path: '/units', icon: Layers },
    { name: 'Building Layout', path: '/layout', icon: LayoutGrid },
    { name: 'Tenants', path: '/tenants', icon: Users },
    { name: 'Payments', path: '/payments', icon: CreditCard },
    { name: 'Bills', path: '/bills', icon: FileText },
    { name: 'Taxes', path: '/taxes', icon: Receipt },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const tenantMenuItems = [
    { name: 'Dashboard', path: '/tenant', icon: LayoutDashboard, end: true },
    { name: 'My Rent', path: '/tenant/payments', icon: CreditCard },
    { name: 'Utility Bills', path: '/tenant/bills', icon: FileText },
    { name: 'Settings', path: '/tenant/settings', icon: Settings },
  ];

  const menuItems = userData?.role === 'tenant' ? tenantMenuItems : ownerMenuItems;
  const homePath = userData?.role === 'tenant' ? '/tenant' : '/dashboard';

  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-[240px] flex-col border-r border-neutral-200 bg-white text-neutral-950 md:flex">
      {/* Branding */}
      <Link to={homePath} className="block p-6 transition-colors hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-900">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-950">
          Veedu<span className="text-neutral-500">Ledger</span>
        </h1>
        <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
          Track your property. Manage with clarity.
        </p>
      </Link>

      {/* Navigation */}
      <nav aria-label="Primary navigation" className="min-h-0 flex-1 space-y-1 overflow-y-auto px-4 py-4">
        {userData?.role === 'admin' && (
          <Link
            to="/admin"
            className="mb-4 flex items-center gap-3 rounded-lg border border-neutral-300 bg-neutral-100 px-3 py-2.5 text-neutral-900 transition-colors hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
          >
            <ShieldCheck size={20} className="shrink-0" aria-hidden="true" />
            <span className="text-sm font-bold">Admin Panel</span>
          </Link>
        )}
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

      {/* User Info */}
      <div className="border-t border-neutral-200 p-4">
        <div className="flex min-w-0 items-center gap-3 px-2 py-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-xs font-bold text-white">
            {currentUser?.email?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-neutral-900">
              {currentUser?.displayName || currentUser?.email?.split('@')[0]}
            </p>
            <p className="truncate text-[10px] text-neutral-500">{currentUser?.email}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
