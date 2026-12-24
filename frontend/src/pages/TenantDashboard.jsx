import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { paymentService } from '../services/paymentService';
import { billService } from '../services/billService';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  FileText, 
  Clock, 
  Home, 
  AlertCircle,
  IndianRupee,
  ChevronRight,
  Loader2
} from 'lucide-react';

const TenantDashboard = () => {
  const { currentUser, userData } = useAuth();
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [dashboardData, setDashboardData] = useState({
    nextRent: null,
    recentPayments: [],
    activeBills: []
  });

  useEffect(() => {
    const fetchTenantData = async () => {
      if (!currentUser || !userData?.tenantId) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        setLoadError(false);
        const [payments, bills] = await Promise.all([
          paymentService.getForTenant(userData.tenantId),
          billService.getForTenant(userData.tenantId)
        ]);

        setDashboardData({
          nextRent: payments.find(p => p.status === 'pending') || null,
          recentPayments: payments.filter(p => p.status === 'paid').slice(0, 5),
          activeBills: bills.filter(bill => bill.status === 'pending')
        });
      } catch (err) {
        console.error("Error fetching tenant dashboard data:", err);
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchTenantData();
  }, [currentUser, userData?.tenantId]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Welcome Home</h1>
        <p className="text-slate-500 mt-1 font-medium">Everything you need for your stay.</p>
      </header>

      {!userData?.tenantId ? (
        <section role="status" className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
          <h2 className="font-bold">Your portal invitation is not linked yet</h2>
          <p className="mt-1 text-sm">Ask your property manager to resend the invitation to the email address you used to sign in.</p>
        </section>
      ) : loadError ? (
        <section role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800">
          We couldn’t load your rent and bill details. Refresh the page or try again shortly.
        </section>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Section */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Status Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Home size={120} />
            </div>
            
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-black uppercase tracking-widest mb-4">
                Current Status
              </span>
              
              {dashboardData.nextRent ? (
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">Next Rent Payment Due</h3>
                  <p className="text-slate-500 mb-6 font-medium">For the month of {dashboardData.nextRent.month}</p>
                  <div className="text-4xl font-black text-slate-900 flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-slate-400">₹</span>
                    {dashboardData.nextRent.amount?.toLocaleString()}
                  </div>
                  <Link to="/tenant/payments" className="mt-8 inline-flex px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-95">
                    View payment details
                  </Link>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-3 text-emerald-600 mb-4">
                    <div className="p-2 bg-emerald-50 rounded-full">
                      <Clock size={24} />
                    </div>
                    <h3 className="text-xl font-bold">{userData?.tenantId ? 'All Rent Paid!' : 'No rent schedule yet'}</h3>
                  </div>
                  <p className="text-slate-500 font-medium">{userData?.tenantId ? 'You are currently all caught up on your rent payments. Have a great day!' : 'Your property manager has not linked a rent schedule to this portal yet.'}</p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Clock size={20} className="text-blue-600" />
              Recent Payments
            </h2>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {dashboardData.recentPayments.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {dashboardData.recentPayments.map((payment) => (
                    <div key={payment.id} className="p-5 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                          <CreditCard size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">Rent Payment - {payment.month}</p>
                          <p className="text-xs text-slate-500 font-medium">Paid via {payment.method || 'Online'}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-slate-900">₹{payment.amount?.toLocaleString()}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{new Date(payment.createdAt?.toDate?.() || Date.now()).toLocaleDateString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center">
                  <CreditCard className="mx-auto text-slate-200 mb-3" size={48} />
                  <p className="text-slate-400 font-medium">No recent payment history.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          
          {/* Quick Info */}
          <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl shadow-slate-900/10">
            <h3 className="text-lg font-bold mb-6">Need Help?</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
                  <AlertCircle size={20} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-sm font-bold">Contact Manager</p>
                  <p className="text-xs text-slate-400 mt-0.5">Quick support for maintenance.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
                  <FileText size={20} className="text-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-bold">Lease Agreement</p>
                  <p className="text-xs text-slate-400 mt-0.5">View your contract terms.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Active Bills */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Utility Bills</h3>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
              {dashboardData.activeBills.length > 0 ? (
                <div className="space-y-3">
                  {dashboardData.activeBills.slice(0, 3).map(bill => (
                    <div key={bill.id} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                      <div>
                        <p className="text-sm font-bold capitalize text-slate-900">{bill.type || 'Utility'} bill</p>
                        <p className="text-xs text-slate-500">Due {bill.dueDate || 'date not set'}</p>
                      </div>
                      <p className="shrink-0 font-black text-slate-900">₹{Number(bill.amount || 0).toLocaleString()}</p>
                    </div>
                  ))}
                  <Link to="/tenant/bills" className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700">
                    View all bills <ChevronRight size={16} />
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-4">
                  <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3">
                    <FileText className="text-slate-300" size={24} />
                  </div>
                  <p className="text-sm text-slate-500 font-medium">No pending utility bills.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TenantDashboard;
