import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn, AlertCircle, Loader2, CheckCircle2, ArrowLeft, MailCheck } from 'lucide-react';
import { isSignInWithEmailLink } from 'firebase/auth';
import Modal from '../components/ui/Modal';
import FormInput from '../components/ui/FormInput';
import { useAuth } from '../context/AuthContext';
import { auth } from '../services/firebase';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle, resetPassword, sendLoginLink, loginWithEmailLink } = useAuth();
  const navigate = useNavigate();

  const [emailLinkPage] = useState(() => isSignInWithEmailLink(auth, window.location.href));
  const [emailLinkEmail, setEmailLinkEmail] = useState(() => window.localStorage.getItem('veeduledger.emailForSignIn') || '');
  const [emailLinkLoading, setEmailLinkLoading] = useState(false);
  const [emailLinkError, setEmailLinkError] = useState('');
  const [isEmailLinkModalOpen, setIsEmailLinkModalOpen] = useState(false);
  const [emailLinkSending, setEmailLinkSending] = useState(false);
  const [emailLinkSent, setEmailLinkSent] = useState(false);
  const [emailLinkSendError, setEmailLinkSendError] = useState('');
  const autoCompleteStarted = useRef(false);

  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState('');
  const [resetError, setResetError] = useState('');

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError('Failed to sign in with Google. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setResetError('');
    setResetSuccess('');
    setResetLoading(true);

    try {
      await resetPassword(resetEmail);
      setResetSuccess('Check your inbox for further instructions.');
    } catch (err) {
      console.error(err);
      setResetError('Failed to send password reset email. Please check the email address.');
    } finally {
      setResetLoading(false);
    }
  };

  const completeEmailLink = useCallback(async (address) => {
    setEmailLinkLoading(true);
    setEmailLinkError('');
    try {
      const { profile } = await loginWithEmailLink(address, window.location.href);
      navigate(profile.role === 'tenant' ? '/tenant' : profile.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
    } catch (err) {
      console.error('Email-link sign-in failed:', err);
      const messages = {
        'auth/expired-action-code': 'This sign-in link has expired. Request a new one.',
        'auth/invalid-action-code': 'This sign-in link is invalid or already used. Request a new one.',
        'auth/invalid-email': 'Enter the email address that received the sign-in link.'
      };
      setEmailLinkError(messages[err.code] || err.message || 'We could not sign you in. Request a new link and try again.');
    } finally {
      setEmailLinkLoading(false);
    }
  }, [loginWithEmailLink, navigate]);

  useEffect(() => {
    if (!emailLinkPage || autoCompleteStarted.current) return;
    const savedEmail = window.localStorage.getItem('veeduledger.emailForSignIn');
    if (savedEmail) {
      autoCompleteStarted.current = true;
      // Completing a persisted email-link sign-in starts an async auth request.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      completeEmailLink(savedEmail);
    }
  }, [emailLinkPage, completeEmailLink]);

  const handleSendLoginLink = async (event) => {
    event.preventDefault();
    setEmailLinkSending(true);
    setEmailLinkSendError('');
    try {
      await sendLoginLink(emailLinkEmail);
      setEmailLinkSent(true);
    } catch (err) {
      console.error('Could not send sign-in link:', err);
      setEmailLinkSendError('We could not send the sign-in link. Check Firebase email-link settings and try again.');
    } finally {
      setEmailLinkSending(false);
    }
  };

  if (emailLinkPage) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Link to="/login" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-blue-600">
            <ArrowLeft size={16} /> Back to sign in
          </Link>
          <section className="rounded-2xl border border-gray-100 bg-white p-8 shadow-xl shadow-blue-900/5">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><MailCheck size={24} /></div>
            <h1 className="text-2xl font-black text-gray-900">Complete email sign-in</h1>
            <p className="mt-2 text-sm text-gray-500">Confirm the email address that received this secure sign-in link.</p>
            {emailLinkError && <div role="alert" className="mt-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-700">{emailLinkError}</div>}
            {emailLinkLoading ? (
              <div role="status" className="mt-6 flex items-center justify-center gap-3 py-4 text-sm font-semibold text-gray-600"><Loader2 className="animate-spin text-blue-600" size={20} /> Signing you in…</div>
            ) : (
              <form onSubmit={(event) => { event.preventDefault(); completeEmailLink(emailLinkEmail); }} className="mt-6 space-y-5">
                <div>
                  <label htmlFor="email-link-address" className="mb-2 block text-sm font-semibold text-gray-700">Email address</label>
                  <input id="email-link-address" type="email" autoComplete="email" required value={emailLinkEmail} onChange={(event) => setEmailLinkEmail(event.target.value)} className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
                </div>
                <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-bold text-white hover:bg-blue-700">
                  <LogIn size={18} /> Complete sign-in
                </button>
              </form>
            )}
          </section>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back to Home */}
        <Link 
          to="/" 
          className="flex items-center gap-2 text-gray-400 hover:text-blue-600 transition-colors mb-8 font-bold text-sm group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        {/* Branding */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-block">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-2">
              Veedu<span className="text-blue-600">Ledger</span>
            </h1>
          </Link>
          <p className="text-gray-500 font-medium">
            Track your property. Manage with clarity.
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-blue-900/5 border border-gray-100 p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Welcome Back</h2>
          
          {error && (
            <div role="alert" className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-red-600 text-sm animate-shake">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
                <label htmlFor="login-email" className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-3 top-3.5 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                <input 
                  type="email" 
                  id="login-email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-700"
                  required
                />
              </div>
            </div>

            <div>
                <label htmlFor="login-password" className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-3.5 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                <input 
                  type="password" 
                  id="login-password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-700"
                  required
                />
              </div>
              <div className="flex justify-end mt-2">
                <button 
                  type="button"
                  onClick={() => setIsResetModalOpen(true)}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEmailLinkEmail(email);
                  setEmailLinkSent(false);
                  setEmailLinkSendError('');
                  setIsEmailLinkModalOpen(true);
                }}
                className="mt-2 text-xs font-semibold text-gray-500 hover:text-blue-600"
              >
                Sign in with an email link
              </button>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 active:scale-[0.98]"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <LogIn size={20} />}
              {loading ? 'Signing In...' : 'Sign In'}
            </button>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-400">Or continue with</span>
              </div>
            </div>

            <button 
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-3 shadow-sm active:scale-[0.98]"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.67-.35-1.39-.35-2.09s.13-1.42.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-500">
              Don't have an account? <Link to="/signup" className="text-blue-600 font-bold hover:underline">Sign Up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>

      {/* Forgot Password Modal */}
      <Modal 
        isOpen={isResetModalOpen} 
        onClose={() => {
          setIsResetModalOpen(false);
          setResetSuccess('');
          setResetError('');
        }} 
        title="Reset Password"
      >
        <div className="py-4 space-y-6">
          <p className="text-sm text-gray-500 font-medium">
            Enter your email address and we'll send you a link to reset your password.
          </p>

          {resetSuccess && (
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-3 text-emerald-600 text-sm animate-in fade-in zoom-in duration-300">
              <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
              <p className="font-bold">{resetSuccess}</p>
            </div>
          )}

          {resetError && (
            <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-red-600 text-sm">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <p>{resetError}</p>
            </div>
          )}

          {!resetSuccess && (
            <form onSubmit={handleResetPassword} className="space-y-6">
              <FormInput 
                label="Email Address"
                type="email"
                icon={Mail}
                placeholder="Enter your registered email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                required
              />
              
              <button 
                type="submit"
                disabled={resetLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-600/20 active:scale-[0.98]"
              >
                {resetLoading ? <Loader2 className="animate-spin" size={20} /> : <LogIn size={20} />}
                {resetLoading ? 'Sending Link...' : 'Send Reset Link'}
              </button>
            </form>
          )}

          {resetSuccess && (
            <button 
              onClick={() => setIsResetModalOpen(false)}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-4 rounded-xl transition-all"
            >
              Close
            </button>
          )}
        </div>
      </Modal>

      <Modal
        isOpen={isEmailLinkModalOpen}
        onClose={() => setIsEmailLinkModalOpen(false)}
        title="Sign in with an email link"
      >
        <div className="space-y-5 py-3">
          {emailLinkSent ? (
            <div role="status" className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
              Check your inbox for a secure sign-in link. You can open it on this device or enter the same email when signing in elsewhere.
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-500">We’ll email you a secure sign-in link. Use the same address your property manager invited.</p>
              {emailLinkSendError && <p role="alert" className="text-sm font-semibold text-red-600">{emailLinkSendError}</p>}
              <form onSubmit={handleSendLoginLink} className="space-y-5">
                <FormInput label="Email Address" type="email" icon={Mail} autoComplete="email" value={emailLinkEmail} onChange={(event) => setEmailLinkEmail(event.target.value)} required />
                <button type="submit" disabled={emailLinkSending} className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-bold text-white hover:bg-blue-700 disabled:bg-blue-300">
                  {emailLinkSending ? <Loader2 className="animate-spin" size={18} /> : <MailCheck size={18} />}
                  {emailLinkSending ? 'Sending link…' : 'Send sign-in link'}
                </button>
              </form>
            </>
          )}
        </div>
      </Modal>
    </>
  );
};

export default Login;
