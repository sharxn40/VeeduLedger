import { LogOut } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Topbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, currentUser, userData } = useAuth();
  
  // Convert path to title
  const getPageTitle = () => {
    const segments = location.pathname.split('/');
    const path = segments[1];
    const subPath = segments[2];
    
    if (!path) return 'Dashboard';

    if (path === 'tenant') {
      const tenantMap = {
        'payments': 'Rent & Payments',
        'bills': 'Utility Bills',
        'settings': 'Account Settings'
      };
      return tenantMap[subPath] || 'Tenant Portal';
    }
    
    if (path === 'admin') {
      if (!subPath) return 'Admin Overview';
      const adminMap = {
        'users': 'User Management',
        'buildings': 'Global Buildings',
        'payments': 'Global Payments',
        'units': 'Global Units',
        'tenants': 'Global Tenants',
        'bills': 'Global Bills & Taxes'
      };
      return adminMap[subPath] || 'Admin Dashboard';
    }

    const titleMap = {
      'buildings': 'Properties',
      'units': 'Units',
      'layout': 'Building Layout',
      'tenants': 'Tenants',
      'payments': 'Payments',
      'bills': 'Utility Bills',
      'taxes': 'Taxes',
      'settings': 'Settings'
    };
    return titleMap[path] || path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <header className="sticky top-0 z-40 flex h-[64px] items-center justify-between border-b border-neutral-200 bg-white/90 px-4 backdrop-blur-md md:h-[70px] md:px-8">
      <div className="flex items-center gap-4">
        {/* Mobile Branding (Show small V on mobile topbar) */}
        <div className="mr-2 flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-950 text-sm font-black text-white md:hidden">
          V
        </div>
        
        <h2 className="text-lg font-black tracking-tight text-neutral-950 md:text-2xl">{getPageTitle()}</h2>
        
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <div className="mx-1 hidden h-8 w-px bg-neutral-200 sm:block"></div>

        <div className="flex items-center gap-2 md:gap-3">
          {/* User Profile */}
          <div className="flex items-center gap-2 px-1 py-1 md:px-2 md:py-1.5 rounded-xl">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-neutral-800 text-sm font-black text-white shadow-sm md:h-10 md:w-10">
              {currentUser?.photoURL ? (
                <img src={currentUser.photoURL} alt="Avatar" className="w-full h-full rounded-full object-cover" />
              ) : (
                (currentUser?.displayName || currentUser?.email)?.charAt(0).toUpperCase()
              )}
            </div>
            <div className="hidden sm:flex flex-col items-start leading-tight">
              <span className="text-sm font-black text-neutral-950">
                {currentUser?.displayName || currentUser?.email?.split('@')[0]}
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-500">
                {userData?.role === 'admin' ? 'Administrator' : userData?.role === 'tenant' ? 'Tenant' : 'Manager'}
              </span>
            </div>
          </div>

          {/* Logout Button */}
          <button 
            onClick={async () => {
              try {
                await logout();
                navigate('/login');
              } catch (err) {
                console.error("Logout failed", err);
              }
            }}
            className="rounded-xl p-2.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
