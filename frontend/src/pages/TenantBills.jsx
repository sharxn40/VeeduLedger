import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, FileText, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { billService } from '../services/billService';

const TenantBills = () => {
  const { userData } = useAuth();
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!userData?.tenantId) { setLoading(false); return; }
      try {
        const records = await billService.getForTenant(userData.tenantId);
        if (active) setBills(records);
      } catch (loadError) {
        console.error('Failed to load tenant bills:', loadError);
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
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-950">Utility bills</h1>
        <p className="mt-1 text-sm text-slate-600">Review bills recorded for your unit and their status.</p>
      </header>
      {!userData?.tenantId ? <p role="status" className="border-y border-amber-200 bg-amber-50/70 px-4 py-5 text-sm text-amber-950">Your invitation isn’t linked yet. Ask your property manager to invite the email you use to sign in.</p>
        : error ? <p role="alert" className="border-y border-rose-200 bg-rose-50/70 px-4 py-5 text-sm text-rose-900">We couldn’t load your bills. Refresh the page and try again.</p>
          : bills.length === 0 ? <div className="flex items-start gap-3 border-y border-slate-200 py-6"><FileText size={20} className="mt-0.5 text-slate-500" /><div><h2 className="font-semibold text-slate-900">No bills recorded yet</h2><p className="mt-1 text-sm text-slate-600">Bills for your unit will appear here when your property manager adds them.</p></div></div>
            : <div className="divide-y divide-slate-200 border-y border-slate-200">
              {bills.map(bill => <article key={bill.id} className="grid gap-2 py-4 sm:grid-cols-[1fr_auto_auto_auto] sm:items-center sm:gap-6">
                <div><h2 className="text-sm font-semibold capitalize text-slate-950">{bill.type || 'Utility'} bill</h2><p className="mt-1 text-sm text-slate-600">{bill.buildingName || 'Property'}{bill.unitNumber ? ` · Unit ${bill.unitNumber}` : ''}</p><p className="mt-1 text-xs text-slate-500">Due {bill.dueDate || 'date not set'}</p></div>
                <span className={`w-fit rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${bill.status === 'paid' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-900'}`}>{bill.status || 'pending'}</span>
                <span className="text-base font-semibold text-slate-950">₹{Number(bill.amount || 0).toLocaleString()}</span>
                {bill.receiptUrl ? <a href={bill.receiptUrl} target="_blank" rel="noreferrer" aria-label="Open bill receipt" className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-blue-800 hover:text-blue-950"><ExternalLink size={15} /> Receipt</a> : <span className="text-xs text-slate-400">No receipt</span>}
              </article>)}
            </div>}
      <Link to="/tenant" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-800"><ArrowLeft size={16} /> Back to dashboard</Link>
    </main>
  );
};

export default TenantBills;
