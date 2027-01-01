import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { paymentService } from '../services/paymentService';

const TenantPayments = () => {
  const { userData } = useAuth();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!userData?.tenantId) { setLoading(false); return; }
      try {
        const records = await paymentService.getForTenant(userData.tenantId);
        if (active) setPayments(records);
      } catch (loadError) {
        console.error('Failed to load tenant payments:', loadError);
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, [userData?.tenantId]);

  if (loading) return <div role="status" className="flex justify-center py-20"><Loader2 className="animate-spin text-blue-700" size={36} /></div>;

  return (
    <main className="mx-auto max-w-5xl space-y-6 pb-24 md:pb-8">
      <header className="border-b border-slate-200 pb-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">Tenant portal</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-950">Rent and payments</h1>
        <p className="mt-1 text-sm text-slate-600">Review rent records and payment status.</p>
      </header>
      {!userData?.tenantId ? <p role="status" className="border-y border-amber-200 bg-amber-50/70 px-4 py-5 text-sm text-amber-950">Your invitation isn’t linked yet. Ask your property manager to invite the email you use to sign in.</p>
        : error ? <p role="alert" className="border-y border-rose-200 bg-rose-50/70 px-4 py-5 text-sm text-rose-900">We couldn’t load your payments. Refresh the page and try again.</p>
          : payments.length === 0 ? <div className="flex items-start gap-3 border-y border-slate-200 py-6"><CreditCard size={20} className="mt-0.5 text-slate-500" /><div><h2 className="font-semibold text-slate-900">No rent records yet</h2><p className="mt-1 text-sm text-slate-600">Your property manager’s rent records will appear here.</p></div></div>
            : <div className="divide-y divide-slate-200 border-y border-slate-200">
              {payments.map(payment => <article key={payment.id} className="grid gap-2 py-4 sm:grid-cols-[1fr_auto_auto] sm:items-center sm:gap-6">
                <div><h2 className="text-sm font-semibold text-slate-950">{payment.month || 'Rent payment'}</h2><p className="mt-1 text-sm text-slate-600">{payment.buildingName || 'Property'}{payment.unitNumbers?.length ? ` · Unit ${payment.unitNumbers.join(', ')}` : ''}</p></div>
                <span className={`w-fit rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${payment.status === 'paid' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-900'}`}>{payment.status || 'pending'}</span>
                <span className="text-base font-semibold text-slate-950">₹{Number(payment.amount || 0).toLocaleString()}</span>
              </article>)}
            </div>}
      <Link to="/tenant" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-800"><ArrowLeft size={16} /> Back to dashboard</Link>
    </main>
  );
};

export default TenantPayments;
