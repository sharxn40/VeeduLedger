import React from 'react';
import { useDashboardData } from '../hooks/useDashboardData';
import { useSettings } from '../context/SettingsContext';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  CreditCard,
  FileText,
  Home,
  Loader2,
  Plus,
  UserRoundPlus,
  Users
} from 'lucide-react';

const Dashboard = () => {
  const { stats, loading } = useDashboardData();
  const { settings } = useSettings();
  const currencySymbol = settings?.currencySymbol || '₹';
  const navigate = useNavigate();
  const monthLabel = new Date().toLocaleString('en', { month: 'long', year: 'numeric' });

  if (loading) {
    return <div role="status" className="flex justify-center py-20"><Loader2 className="animate-spin text-blue-700" size={36} /></div>;
  }

  const figures = [
    { label: 'Properties', value: stats.totalBuildings, detail: 'Buildings in portfolio', icon: Building2 },
    { label: 'Occupancy', value: `${stats.totalUnits - stats.vacantUnits} / ${stats.totalUnits}`, detail: `${stats.occupancyRate}% occupied`, icon: Home },
    { label: 'Tenants', value: stats.activeTenants, detail: 'Active leases', icon: Users },
    { label: 'Unpaid bills', value: stats.unpaidBillsCount, detail: 'Need review', icon: FileText }
  ];

  const actions = [
    { label: 'Add a tenant', path: '/tenants/add', icon: UserRoundPlus },
    { label: 'Add a unit', path: '/units/add', icon: Home },
    { label: 'Record rent', path: '/payments', icon: CreditCard },
    { label: 'Add a bill', path: '/bills', icon: FileText }
  ];

  const attentionItems = [
    stats.pendingMTD > 0 && {
      title: 'Rent to collect',
      detail: `${currencySymbol}${stats.pendingMTD.toLocaleString()} is still pending this month.`,
      count: `${currencySymbol}${stats.pendingMTD.toLocaleString()}`,
      path: '/payments',
      tone: 'amber'
    },
    stats.unpaidBillsCount > 0 && {
      title: 'Unpaid utility bills',
      detail: `${stats.unpaidBillsCount} ${stats.unpaidBillsCount === 1 ? 'bill needs' : 'bills need'} attention.`,
      count: stats.unpaidBillsCount,
      path: '/bills',
      tone: 'rose'
    },
    stats.vacantUnits > 0 && {
      title: 'Vacant units',
      detail: `${stats.vacantUnits} ${stats.vacantUnits === 1 ? 'unit is' : 'units are'} available to rent.`,
      count: stats.vacantUnits,
      path: '/units',
      tone: 'blue'
    }
  ].filter(Boolean);

  const activityIcon = (type) => {
    if (type === 'payment') return CreditCard;
    if (type === 'tenant') return Users;
    if (type === 'bill') return FileText;
    return Activity;
  };

  return (
    <main className="mx-auto max-w-7xl space-y-7 pb-24 md:pb-8">
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Portfolio overview</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-950">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">A clear view of your properties, rent, and open work.</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
          <CalendarDays size={17} className="text-slate-500" />
          <span>{monthLabel}</span>
        </div>
      </header>

      <section aria-label="Monthly rent summary" className="grid overflow-hidden rounded-2xl bg-[#172b3b] text-white shadow-sm md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="p-6 md:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Rent received this month</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight">{currencySymbol}{stats.revenueMTD.toLocaleString()}</p>
          <p className="mt-2 text-sm text-slate-300">Recorded payments for {monthLabel}</p>
        </div>
        <div className="border-t border-white/10 p-6 md:border-l md:border-t-0 md:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Still to collect</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight">{currencySymbol}{stats.pendingMTD.toLocaleString()}</p>
          <Link to="/payments" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-blue-200">
            Review rent <ArrowRight size={15} />
          </Link>
        </div>
        <div className="border-t border-white/10 p-6 md:border-l md:border-t-0 md:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Occupancy</p>
          <div className="mt-2 flex items-baseline gap-2">
            <p className="text-2xl font-semibold tracking-tight">{stats.occupancyRate}%</p>
            <p className="text-sm text-slate-300">{stats.totalUnits - stats.vacantUnits} of {stats.totalUnits} units</p>
          </div>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/15" aria-label={`${stats.occupancyRate}% occupancy`}>
            <div className="h-full rounded-full bg-[#a9c8b6]" style={{ width: `${stats.occupancyRate}%` }} />
          </div>
        </div>
      </section>

      <section aria-label="Portfolio figures" className="grid grid-cols-2 border-y border-slate-200 md:grid-cols-4">
        {figures.map(({ label, value, detail, icon: Icon }, index) => (
          <div key={label} className={`flex min-h-28 items-start gap-3 px-3 py-5 sm:px-5 ${index > 0 ? 'border-l border-slate-200' : ''}`}>
            <Icon size={18} className="mt-0.5 shrink-0 text-slate-500" />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
              <p className="mt-1 text-xl font-semibold text-slate-950">{value}</p>
              <p className="mt-0.5 truncate text-xs text-slate-500">{detail}</p>
            </div>
          </div>
        ))}
      </section>

      <section aria-label="Quick actions" className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-5">
        <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Shortcuts</span>
        {actions.map(({ label, path, icon: Icon }, index) => (
          <Link key={label} to={path} className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold transition-colors ${index === 0 ? 'bg-blue-700 text-white hover:bg-blue-800' : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'}`}>
            {index === 0 ? <Plus size={16} /> : <Icon size={16} />}
            {label}
          </Link>
        ))}
      </section>

      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <section aria-labelledby="attention-title">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="attention-title" className="text-lg font-semibold text-slate-950">Needs attention</h2>
            {attentionItems.length > 0 && <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{attentionItems.length}</span>}
          </div>
          {attentionItems.length ? (
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {attentionItems.map((item) => (
                <button key={item.title} type="button" onClick={() => navigate(item.path)} className="flex w-full items-center gap-3 py-4 text-left hover:bg-slate-50">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.tone === 'amber' ? 'bg-amber-50 text-amber-700' : item.tone === 'rose' ? 'bg-rose-50 text-rose-700' : 'bg-blue-50 text-blue-700'}`}>
                    {item.tone === 'amber' ? <CircleDollarSign size={18} /> : item.tone === 'rose' ? <AlertCircle size={18} /> : <Home size={18} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-slate-900">{item.title}</span>
                    <span className="mt-0.5 block text-sm text-slate-600">{item.detail}</span>
                  </span>
                  <span className="text-sm font-semibold text-slate-800">{item.count}</span>
                  <ArrowRight size={16} className="shrink-0 text-slate-400" />
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-3 border-y border-slate-200 py-5 text-slate-700">
              <CheckCircle2 size={19} className="text-emerald-700" />
              <p className="text-sm font-medium">You’re all caught up. Nothing needs attention right now.</p>
            </div>
          )}
        </section>

        <section aria-labelledby="activity-title">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="activity-title" className="text-lg font-semibold text-slate-950">Recent activity</h2>
            <Clock3 size={17} className="text-slate-500" />
          </div>
          {stats.recentActivities?.length ? (
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {stats.recentActivities.map((activity, index) => {
                const Icon = activityIcon(activity.type);
                return (
                  <div key={activity.id || index} className="flex items-center gap-3 py-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600"><Icon size={17} /></span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-900">{activity.desc}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{activity.date ? new Date(activity.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Recently'}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center gap-3 border-y border-slate-200 py-5 text-slate-600">
              <Activity size={18} className="text-slate-400" />
              <p className="text-sm">Activity will appear here as you manage the portfolio.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Dashboard;
