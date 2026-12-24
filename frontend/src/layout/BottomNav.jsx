import React, { useEffect, useState } from 'react';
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
          className="md:hidden fixed inset-0 z-[60] bg-slate-950/30"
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
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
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
                    `flex min-h-12 items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-700 hover:bg-gray-50'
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
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-gray-100 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.05)]"
      >
        <div className="grid grid-cols-5 px-1 pt-2">
          {primaryItems.map(({ name, path, icon: Icon, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              onClick={closeMore}
              className={({ isActive }) =>
                `flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${
                  isActive ? 'text-blue-700' : 'text-gray-500 hover:text-gray-800'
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
            className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 text-gray-500 transition-colors hover:text-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 ${
              moreIsActive || moreOpen ? 'text-blue-700' : ''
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
