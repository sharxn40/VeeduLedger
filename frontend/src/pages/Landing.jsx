import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CreditCard, FileText, Users } from 'lucide-react';

const features = [
  { icon: Building2, title: 'Properties and units', detail: 'Keep buildings, floors, and occupancy organized together.' },
  { icon: CreditCard, title: 'Rent records', detail: 'Record payments and see what is still due.' },
  { icon: Users, title: 'Tenant portal', detail: 'Give each tenant access to their own rent and bill details.' },
  { icon: FileText, title: 'Bills and documents', detail: 'Keep utility bills and property records easy to find.' }
];

const Landing = () => (
  <div className="min-h-screen bg-white text-neutral-950">
    <header className="border-b border-neutral-200">
      <nav className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
        <Link to="/" className="text-xl font-bold tracking-tight text-neutral-950">VeeduLedger</Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <Link to="/login" className="rounded-lg px-3 py-2 text-sm font-semibold text-neutral-700 hover:bg-neutral-100">Sign in</Link>
          <Link to="/signup" className="rounded-lg bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-700">Create account</Link>
        </div>
      </nav>
    </header>

    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-14 md:py-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">Property management, made clear</p>
          <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight text-neutral-950 sm:text-5xl md:text-6xl">Your properties, in order.</h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-neutral-600 sm:text-lg">Manage buildings, tenants, rent, and bills from one focused workspace.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link to="/signup" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-neutral-950 px-5 text-sm font-semibold text-white transition hover:bg-neutral-700">Get started <ArrowRight size={17} /></Link>
            <Link to="/login" className="inline-flex min-h-12 items-center rounded-lg border border-neutral-300 px-5 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-100">Sign in</Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-[0_24px_60px_-42px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-5 py-4 sm:px-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">Owner workspace</p>
              <h2 className="mt-1 text-lg font-semibold tracking-tight">Everything in its place</h2>
            </div>
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-neutral-950 text-white"><Building2 size={19} /></span>
          </div>
          <div className="space-y-2 p-3 sm:p-4">
            {[
              ['Properties', 'Buildings and units', Building2],
              ['Tenants', 'Leases and portal access', Users],
              ['Rent', 'Payments and due records', CreditCard],
              ['Bills', 'Utility costs and documents', FileText]
            ].map(([title, detail, Icon]) => (
              <div key={title} className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-neutral-100 text-neutral-800"><Icon size={17} /></span>
                <div className="min-w-0"><p className="text-sm font-semibold text-neutral-950">{title}</p><p className="mt-0.5 text-xs text-neutral-500">{detail}</p></div>
                <ArrowRight size={15} className="ml-auto shrink-0 text-neutral-400" />
              </div>
            ))}
          </div>
          <p className="border-t border-neutral-200 px-5 py-3 text-xs text-neutral-500 sm:px-6">A simple overview of the tools inside VeeduLedger.</p>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
          <div className="mb-7 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">Built for the everyday work</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">The details you need, without the clutter.</h2>
          </div>
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, detail }) => (
              <article key={title} className="border-t border-neutral-300 pt-4">
                <Icon size={19} className="text-neutral-700" />
                <h3 className="mt-3 text-sm font-semibold text-neutral-950">{title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-neutral-600">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between md:py-11">
        <div><h2 className="text-xl font-semibold tracking-tight">Get your property records in order.</h2><p className="mt-1 text-sm text-neutral-600">Create an account to set up your workspace.</p></div>
        <Link to="/signup" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-neutral-950 px-4 text-sm font-semibold text-white transition hover:bg-neutral-700">Create your account <ArrowRight size={16} /></Link>
      </section>
    </main>

    <footer className="border-t border-neutral-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-5 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span className="font-semibold text-neutral-800">VeeduLedger</span>
        <span>Property records, kept clear.</span>
      </div>
    </footer>
  </div>
);

export default Landing;
