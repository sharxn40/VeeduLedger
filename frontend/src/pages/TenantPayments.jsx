import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, CreditCard, Loader2 } from 'lucide-react';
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
      if (!userData?.tenantId) {
        setLoading(false);
        return;
      }
      setLoading(true);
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

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-blue-600" size={36} /></div>;

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-16">
      <header>
        <p className="text-sm font-bold text-blue-600">TENANT PORTAL</p>
        <h1 className="mt-1 text-3xl font-black text-gray-900">Rent and payments</h1>
        <p className="mt-2 text-gray-500">See your rent charges and recorded payment status.</p>
      </header>

      {!userData?.tenantId ? (
        <div role="status" className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
          Your portal invitation is not linked yet. Ask your property manager to resend it to your sign-in email.
        </div>
      ) : error ? (
        <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800">We couldn’t load your payment records. Refresh the page and try again.</div>
      ) : payments.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <CreditCard className="mx-auto text-gray-300" size={36} />
          <h2 className="mt-3 font-bold text-gray-900">No rent records yet</h2>
          <p className="mt-1 text-sm text-gray-500">Your property manager will add rent records here.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="divide-y divide-gray-100">
            {payments.map(payment => (
              <article key={payment.id} className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600"><CalendarDays size={20} /></div>
                  <div>
                    <h2 className="font-bold text-gray-900">{payment.month || 'Rent payment'}</h2>
                    <p className="mt-1 text-sm text-gray-500">{payment.buildingName || 'Property'}{payment.unitNumbers?.length ? ` · Unit ${payment.unitNumbers.join(', ')}` : ''}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${payment.status === 'paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'}`}>{payment.status || 'pending'}</span>
                  <span className="text-lg font-black text-gray-900">₹{Number(payment.amount || 0).toLocaleString()}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      <Link to="/tenant" className="inline-flex rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50">Back to dashboard</Link>
    </div>
  );
};

export default TenantPayments;
