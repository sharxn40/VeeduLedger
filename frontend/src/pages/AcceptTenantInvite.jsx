import { useState } from 'react';
import { Link } from 'react-router-dom';
import { isSignInWithEmailLink, signInWithEmailLink, signOut } from 'firebase/auth';
import { AlertCircle, ArrowLeft, Loader2, MailCheck } from 'lucide-react';
import { auth } from '../services/firebase';
import { tenantService } from '../services/tenantService';

const AcceptTenantInvite = () => {
  const tenantId = new URLSearchParams(window.location.search).get('inviteTenantId');
  const isValidLink = Boolean(tenantId) && isSignInWithEmailLink(auth, window.location.href);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getAcceptErrorMessage = (err) => {
    const messages = {
      'auth/invalid-action-code': 'This invitation link has expired or was already used. Ask your property manager to send a new one.',
      'auth/expired-action-code': 'This invitation link has expired. Ask your property manager to send a new one.',
      'auth/invalid-email': 'This email does not match the invitation. Enter the exact email address where the invitation was sent.',
      'auth/tenant-id-mismatch': 'This invitation belongs to a different sign-in setup. Ask your property manager to send a fresh invitation.',
      'auth/quota-exceeded': 'Email sign-in is temporarily limited. Wait and try again later, or ask your property manager to resend the invitation.',
      'auth/network-request-failed': 'We could not reach Firebase. Check your internet connection and try again.'
    };
    if (messages[err.code]) return messages[err.code];
    if (!err.code && err.message) return err.message;
    return 'We could not connect this account to the tenant record. Check the invitation email and try again.';
  };

  const handleAccept = async (event) => {
    event.preventDefault();
    setError('');
    if (!tenantId || !isValidLink) {
      setError('This invitation link is invalid or expired. Ask your property manager to send a new one.');
      return;
    }

    setLoading(true);
    let signedInUser = null;
    try {
      const credential = await signInWithEmailLink(auth, email.trim().toLowerCase(), window.location.href);
      signedInUser = credential.user;
      await tenantService.acceptInvite(tenantId, credential.user);
      window.location.replace('/tenant');
    } catch (err) {
      console.error('Unable to accept tenant invitation:', err);
      if (signedInUser) await signOut(auth).catch(() => {});
      setError(getAcceptErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link to="/login" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-600">
          <ArrowLeft size={16} /> Back to sign in
        </Link>
        <section className="rounded-2xl border border-gray-100 bg-white p-8 shadow-xl shadow-blue-900/5">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <MailCheck size={24} />
          </div>
          <h1 className="text-2xl font-black text-gray-900">Accept your tenant invitation</h1>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Enter the email address this invitation was sent to. We’ll verify it and connect your tenant portal.
          </p>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Use the exact address in the invitation inbox, even if you use a different email to sign in elsewhere.
          </p>

          {!isValidLink && (
            <div role="alert" className="mt-6 flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm font-medium text-amber-800">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <p>This invitation link is invalid or expired. Ask your property manager to send a new one.</p>
            </div>
          )}

          {error && (
            <div role="alert" aria-live="polite" className="mt-6 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-700">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleAccept} className="mt-6 space-y-5">
            <div>
              <label htmlFor="invite-email" className="mb-2 block text-sm font-semibold text-gray-700">Invited email address</label>
              <input
                id="invite-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
                disabled={!isValidLink || loading}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-60"
              />
            </div>
            <button
              type="submit"
              disabled={!isValidLink || loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              {loading && <Loader2 className="animate-spin" size={18} />}
              {loading ? 'Connecting your account…' : 'Accept invitation'}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
};

export default AcceptTenantInvite;
