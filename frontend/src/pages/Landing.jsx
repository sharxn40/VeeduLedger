import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Check, CreditCard, FileText, ShieldCheck, Users } from 'lucide-react';

const Landing = () => {
  const features = [
    { icon: Building2, title: 'Properties and units', detail: 'Keep buildings, units, and occupancy in one place.' },
    { icon: CreditCard, title: 'Rent tracking', detail: 'See what has been recorded and what is still due.' },
    { icon: Users, title: 'Tenant access', detail: 'Invite tenants to a simple view of their rent and bills.' },
    { icon: FileText, title: 'Bills and records', detail: 'Keep utility bills alongside the property they belong to.' }
  ];

  return (
    <div className="min-h-screen bg-[#f6f5f1] text-slate-900">
      <header className="border-b border-slate-200/80 bg-[#f6f5f1]">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
          <Link to="/" className="text-xl font-bold tracking-tight text-slate-950">Veedu<span className="text-blue-700">Ledger</span></Link>
          <div className="flex items-center gap-3">
            <Link to="/login" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-white">Sign in</Link>
            <Link to="/signup" className="rounded-lg bg-blue-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-900">Create account</Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-14 pt-12 sm:px-8 md:grid-cols-[1.08fr_0.92fr] md:items-center md:pb-20 md:pt-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">Property management, made clearer</p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl md:text-6xl">A calmer way to manage your properties.</h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-600">Keep your buildings, tenants, rent records, and utility bills together—without juggling spreadsheets and messages.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/signup" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-blue-800 px-5 text-sm font-semibold text-white hover:bg-blue-900">Get started <ArrowRight size={17} /></Link>
              <Link to="/login" className="inline-flex min-h-12 items-center rounded-lg border border-slate-300 bg-transparent px-5 text-sm font-semibold text-slate-800 hover:bg-white">Sign in</Link>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-slate-500"><ShieldCheck size={15} /> Tenant access is limited to their own portal records.</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_18px_50px_-32px_rgba(15,23,42,0.28)] sm:p-6">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Portfolio snapshot</p>
                <h2 className="mt-1 text-lg font-semibold text-slate-950">Your properties, at a glance</h2>
              </div>
              <span className="rounded-lg bg-[#f2f1ec] p-2.5 text-slate-700"><Building2 size={20} /></span>
            </div>
            <div className="grid grid-cols-2 divide-x divide-y divide-slate-100">
              <div className="py-5 pr-4"><p className="text-xs font-medium text-slate-500">Rent received</p><p className="mt-1 text-2xl font-semibold text-slate-950">₹42,000</p><p className="mt-1 text-xs text-slate-500">This month</p></div>
              <div className="py-5 pl-4"><p className="text-xs font-medium text-slate-500">Still due</p><p className="mt-1 text-2xl font-semibold text-slate-950">₹8,000</p><p className="mt-1 text-xs text-slate-500">Across 2 units</p></div>
              <div className="flex items-center gap-3 py-4 pr-4"><span className="rounded-lg bg-emerald-50 p-2 text-emerald-800"><Check size={16} /></span><div><p className="text-sm font-semibold text-slate-900">5 of 6 units occupied</p><p className="text-xs text-slate-500">SS Buildings</p></div></div>
              <div className="flex items-center gap-3 py-4 pl-4"><span className="rounded-lg bg-amber-50 p-2 text-amber-800"><FileText size={16} /></span><div><p className="text-sm font-semibold text-slate-900">1 bill to review</p><p className="text-xs text-slate-500">Keep due dates visible</p></div></div>
            </div>
            <div className="mt-1 rounded-xl bg-[#f6f5f1] px-4 py-3 text-xs leading-5 text-slate-600">A sample overview of the rent, units, and records you can manage in VeeduLedger.</div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-12">
            <div className="mb-7 max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-800">One place for the essentials</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Less searching. More confidence in the details.</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ icon: Icon, title, detail }) => (
                <article key={title} className="border-t-2 border-slate-200 pt-4">
                  <Icon size={20} className="text-blue-800" />
                  <h3 className="mt-3 text-sm font-semibold text-slate-950">{title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between md:py-12">
          <div><h2 className="text-xl font-semibold tracking-tight text-slate-950">Ready to get your property records in order?</h2><p className="mt-1 text-sm text-slate-600">Create an account and add your first property.</p></div>
          <Link to="/signup" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-blue-800 px-4 text-sm font-semibold text-white hover:bg-blue-900">Create your account <ArrowRight size={16} /></Link>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="font-semibold text-slate-700">VeeduLedger</span>
          <span>Property records, kept clear.</span>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
