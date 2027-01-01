import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Building2,
  Layers,
  Users,
  CreditCard,
  FileText,
  Receipt,
  LayoutGrid,
  Settings,
  MoreHorizontal,
  X
} from 'lucide-react';

const BottomNav = () => {
  const location = useLocation();
  const { userData } = useAuth();
  const [moreOpen, setMoreOpen] = useState(false);

  const isTenant = userData?.role === 'tenant';
  const primaryItems = isTenant
    ? [
        { name: 'Home', path: '/tenant', icon: LayoutDashboard, end: true },
        { name: 'Rent', path: '/tenant/payments', icon: CreditCard },
        { name: 'Bills', path: '/tenant/bills', icon: FileText }
      ]
    : [
        { name: 'Home', path: '/dashboard', icon: LayoutDashboard, end: true },
        { name: 'Properties', path: '/buildings', icon: Building2 },
        { name: 'Tenants', path: '/tenants', icon: Users },
        { name: 'Rent', path: '/payments', icon: CreditCard }
      ];

  const moreItems = isTenant
    ? [{ name: 'Settings', path: '/tenant/settings', icon: Settings }]
    : [
        { name: 'Units', path: '/units', icon: Layers },
        { name: 'Building Layout', path: '/layout', icon: LayoutGrid },
        { name: 'Bills', path: '/bills', icon: FileText },
        { name: 'Taxes', path: '/taxes', icon: Receipt },
        { name: 'Settings', path: '/settings', icon: Settings }
      ];

  const moreIsActive = moreItems.some(({ path }) =>
    location.pathname === path || location.pathname.startsWith(`${path}/`)
  );

  useEffect(() => {
    if (!moreOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMoreOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moreOpen]);

  const closeMore = () => setMoreOpen(false);

  return (
    <>
      {moreOpen && (
        <div
          className="fixed inset-0 z-[60] bg-neutral-950/30 md:hidden"
          onClick={closeMore}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label="More navigation"
            className="absolute right-3 left-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-2xl"
            style={{ bottom: 'calc(5rem + env(safe-area-inset-bottom))' }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <h2 className="text-sm font-bold text-gray-900">More</h2>
              <button
                type="button"
                onClick={closeMore}
                aria-label="Close navigation menu"
                            className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
              >
                <X size={18} />
              </button>
            </div>
            <nav aria-label="More pages" className="grid grid-cols-2 gap-2">
              {moreItems.map(({ name, path, icon: Icon }) => (
                <NavLink
                  key={path}
                  to={path}
                  onClick={closeMore}
                  className={({ isActive }) =>
                    `flex min-h-12 items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                      isActive
                        ? 'bg-neutral-950 text-white'
                        : 'text-neutral-700 hover:bg-neutral-100'
                    }`
                  }
                >
                  <Icon size={18} aria-hidden="true" />
                  <span>{name}</span>
                </NavLink>
              ))}
            </nav>
          </section>
        </div>
      )}

      <nav
        aria-label="Primary navigation"
        className="fixed bottom-0 left-0 right-0 z-50 border-t border-neutral-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.05)] md:hidden"
      >
        <div className="grid grid-cols-5 px-1 pt-2">
          {primaryItems.map(({ name, path, icon: Icon, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              onClick={closeMore}
              className={({ isActive }) =>
                `flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-900 ${
                  isActive ? 'text-neutral-950' : 'text-neutral-500 hover:text-neutral-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={21} strokeWidth={isActive ? 2.5 : 2} aria-hidden="true" />
                  <span className="max-w-full truncate text-[10px] font-bold leading-tight">
                    {name}
                  </span>
                </>
              )}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => setMoreOpen((open) => !open)}
            aria-haspopup="dialog"
            aria-expanded={moreOpen}
            className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 text-neutral-500 transition-colors hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-900 ${
              moreIsActive || moreOpen ? 'text-neutral-950' : ''
            }`}
          >
            <MoreHorizontal size={21} aria-hidden="true" />
            <span className="text-[10px] font-bold leading-tight">More</span>
          </button>
        </div>
      </nav>
    </>
  );
};

export default BottomNav;
