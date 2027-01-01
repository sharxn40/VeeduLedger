import { useState } from 'react';
import { ArrowLeft, Check, LockKeyhole, Mail, Save, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { sendPasswordResetEmail, updateProfile } from 'firebase/auth';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { auth } from '../services/firebase';

const TenantSettings = () => {
  const { currentUser } = useAuth();
  const { notify } = useNotification();
  const [name, setName] = useState(currentUser?.displayName || '');
  const [saving, setSaving] = useState(false);
  const [sendingReset, setSendingReset] = useState(false);

  const handleSave = async (event) => {
    event.preventDefault();
    const nextName = name.trim();
    if (!currentUser || !nextName) {
      notify('error', 'Enter a name before saving.');
      return;
    }
    setSaving(true);
    try {
      await updateProfile(currentUser, { displayName: nextName });
      setName(nextName);
      notify('success', 'Your profile name was updated.');
    } catch (error) {
      console.error('Tenant profile update failed:', error);
      notify('error', 'Could not update your profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!currentUser?.email) return;
    setSendingReset(true);
    try {
      await sendPasswordResetEmail(auth, currentUser.email);
      notify('success', `Password reset instructions were sent to ${currentUser.email}.`);
    } catch (error) {
      console.error('Tenant password reset email failed:', error);
      notify('error', 'Could not send password reset instructions. Please try again later.');
    } finally {
      setSendingReset(false);
    }
  };

  return (
    <main className="mx-auto max-w-3xl space-y-6 pb-24 md:pb-8">
      <header className="border-b border-slate-200 pb-5">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-600">Tenant portal</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-950">Account settings</h1>
        <p className="mt-1 text-sm text-slate-600">Update your profile and sign-in security.</p>
      </header>

      <section className="border-y border-slate-200 py-5">
        <div className="mb-5">
          <h2 className="text-base font-semibold text-slate-950">Profile</h2>
          <p className="mt-1 text-sm text-slate-600">Your email identifies the tenant portal account and can’t be changed here.</p>
        </div>
        <form onSubmit={handleSave} className="space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Display name</span>
            <span className="relative block">
              <UserRound size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input value={name} onChange={(event) => setName(event.target.value)} maxLength={80} required className="min-h-12 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-900 outline-none focus:border-slate-700 focus:ring-2 focus:ring-slate-200" />
            </span>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Sign-in email</span>
            <span className="relative block">
              <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input value={currentUser?.email || ''} readOnly aria-readonly="true" className="min-h-12 w-full rounded-lg border border-slate-200 bg-slate-100 pl-10 pr-3 text-sm text-slate-600" />
            </span>
          </label>
          <button type="submit" disabled={saving || !name.trim() || name.trim() === (currentUser?.displayName || '')} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50">
            {saving ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Save size={16} />}
            Save profile
          </button>
        </form>
      </section>

      <section className="border-b border-slate-200 pb-5">
        <div className="mb-4 flex items-start gap-3">
          <span className="rounded-lg bg-slate-100 p-2 text-slate-700"><LockKeyhole size={18} /></span>
          <div><h2 className="text-base font-semibold text-slate-950">Password</h2><p className="mt-1 text-sm text-slate-600">We’ll email a secure reset link to your sign-in address.</p></div>
        </div>
        <button type="button" onClick={handlePasswordReset} disabled={sendingReset || !currentUser?.email} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-50">
          {sendingReset ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-400/40 border-t-slate-800" /> : <Mail size={16} />}
          Send password reset email
        </button>
      </section>

      <div className="flex items-center gap-2 text-sm text-slate-600"><Check size={16} /> Lease terms and rent settings are managed by your property manager.</div>
      <Link to="/tenant" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-black"><ArrowLeft size={16} /> Back to dashboard</Link>
    </main>
  );
};

export default TenantSettings;
