import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { paymentService } from '../services/paymentService';
import { billService } from '../services/billService';
import { AlertCircle, ArrowRight, CalendarDays, CheckCircle2, CreditCard, FileText, Home, Loader2 } from 'lucide-react';

const TenantDashboard = () => {
  const { currentUser, userData } = useAuth();
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [dashboardData, setDashboardData] = useState({ nextRent: null, recentPayments: [], activeBills: [] });

  useEffect(() => {
    let active = true;
    const fetchTenantData = async () => {
      if (!currentUser || !userData?.tenantId) {
        setLoading(false);
        return;
      }
      setLoading(true);
      setLoadError(false);
      try {
        const [payments, bills] = await Promise.all([
          paymentService.getForTenant(userData.tenantId),
          billService.getForTenant(userData.tenantId)
        ]);
        if (!active) return;
        setDashboardData({
          nextRent: payments.find(payment => payment.status === 'pending') || null,
          recentPayments: payments.filter(payment => payment.status === 'paid').slice(0, 3),
          activeBills: bills.filter(bill => bill.status === 'pending').slice(0, 3)
        });
      } catch (error) {
        console.error('Error fetching tenant dashboard data:', error);
        if (active) setLoadError(true);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchTenantData();
    return () => { active = false; };
  }, [currentUser, userData?.tenantId]);

  if (loading) return <div role="status" className="flex justify-center py-20"><Loader2 className="animate-spin text-blue-700" size={36} /></div>;

  return (
    <main className="mx-auto max-w-6xl space-y-7 pb-24 md:pb-8">
      <header className="border-b border-slate-200 pb-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">Tenant portal</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-950">Welcome home</h1>
        <p className="mt-1 text-sm text-slate-600">Your rent and property updates, in one place.</p>
      </header>

      {!userData?.tenantId ? (
        <section role="status" className="flex gap-3 border-y border-amber-200 bg-amber-50/70 px-4 py-5 text-amber-950">
          <AlertCircle size={20} className="mt-0.5 shrink-0" />
          <div><h2 className="font-semibold">Your portal isn’t linked yet</h2><p className="mt-1 text-sm">Ask your property manager to send an invitation to the email you used to sign in.</p></div>
        </section>
      ) : loadError ? (
        <section role="alert" className="flex gap-3 border-y border-rose-200 bg-rose-50/70 px-4 py-5 text-rose-900">
          <AlertCircle size={20} className="mt-0.5 shrink-0" /><p className="text-sm">We couldn’t load your details. Refresh the page and try again.</p>
        </section>
      ) : null}

      {userData?.tenantId && !loadError && (
        <section aria-label="Rent status" className="grid overflow-hidden rounded-2xl bg-[#172b3b] text-white md:grid-cols-[1fr_auto] md:items-center">
          <div className="p-6 md:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Rent status</p>
            {dashboardData.nextRent ? (
              <>
                <h2 className="mt-2 text-2xl font-semibold">Payment due</h2>
                <p className="mt-1 text-sm text-slate-300">{dashboardData.nextRent.month || 'Current rent'}{dashboardData.nextRent.dueDate ? ` · Due ${dashboardData.nextRent.dueDate}` : ''}</p>
              </>
            ) : (
              <><h2 className="mt-2 text-2xl font-semibold">You’re all caught up</h2><p className="mt-1 text-sm text-slate-300">No pending rent records at the moment.</p></>
            )}
          </div>
          <div className="border-t border-white/10 px-6 py-5 md:border-l md:border-t-0 md:px-8">
            {dashboardData.nextRent ? <><p className="text-xs font-semibold uppercase tracking-wider text-slate-300">Amount due</p><p className="mt-1 text-2xl font-semibold">₹{Number(dashboardData.nextRent.amount || 0).toLocaleString()}</p></> : <CheckCircle2 size={28} className="text-[#a9c8b6]" />}
            <Link to="/tenant/payments" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-blue-200">View rent records <ArrowRight size={15} /></Link>
          </div>
        </section>
      )}

      <div className="grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="tenant-bills-title">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2"><FileText size={18} className="text-slate-500" /><h2 id="tenant-bills-title" className="text-lg font-semibold text-slate-950">Utility bills</h2></div>
            <Link to="/tenant/bills" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-800 hover:text-blue-950">All bills <ArrowRight size={15} /></Link>
          </div>
          {dashboardData.activeBills.length ? (
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {dashboardData.activeBills.map(bill => <article key={bill.id} className="flex items-center justify-between gap-4 py-4"><div className="min-w-0"><p className="truncate text-sm font-semibold capitalize text-slate-900">{bill.type || 'Utility'} bill</p><p className="mt-1 text-xs text-slate-500">Due {bill.dueDate || 'date not set'}</p></div><p className="shrink-0 text-sm font-semibold text-slate-900">₹{Number(bill.amount || 0).toLocaleString()}</p></article>)}
            </div>
          ) : <p className="border-y border-slate-200 py-5 text-sm text-slate-600">No pending utility bills.</p>}
        </section>

        <section aria-labelledby="tenant-payments-title">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2"><CreditCard size={18} className="text-slate-500" /><h2 id="tenant-payments-title" className="text-lg font-semibold text-slate-950">Recent payments</h2></div>
            <Link to="/tenant/payments" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-800 hover:text-blue-950">All payments <ArrowRight size={15} /></Link>
          </div>
          {dashboardData.recentPayments.length ? (
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {dashboardData.recentPayments.map(payment => <article key={payment.id} className="flex items-center justify-between gap-4 py-4"><div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-900">{payment.month || 'Rent payment'}</p><p className="mt-1 text-xs text-slate-500">{payment.paymentDate?.toDate ? payment.paymentDate.toDate().toLocaleDateString() : 'Recorded payment'}</p></div><p className="shrink-0 text-sm font-semibold text-slate-900">₹{Number(payment.amount || 0).toLocaleString()}</p></article>)}
            </div>
          ) : <div className="flex items-center gap-3 border-y border-slate-200 py-5 text-sm text-slate-600"><CalendarDays size={18} className="text-slate-400" />No payments recorded yet.</div>}
        </section>
      </div>

      <aside className="flex items-start gap-3 border-t border-slate-200 pt-5 text-slate-600">
        <Home size={18} className="mt-0.5 shrink-0 text-slate-500" /><p className="text-sm">For maintenance or lease questions, contact your property manager directly.</p>
      </aside>
    </main>
  );
};

export default TenantDashboard;
