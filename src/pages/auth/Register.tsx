import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import logoUrl from '../../assets/images/logo.png';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name } },
      });
      if (authError) throw authError;

      // Also insert into custom 'users' table
      const { error: dbError } = await supabase
        .from('users')
        .insert([{ name, email, password }]);
      if (dbError) throw dbError;

      if (data.user) {
        setSuccess(true);
        setTimeout(() => navigate('/auth/login'), 3000);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 font-sans antialiased p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm bg-white rounded-3xl shadow-2xl shadow-stone-200 p-10 text-center"
        >
          <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-black text-stone-900 mb-2">You're all set!</h2>
          <p className="text-stone-500 text-sm font-medium mb-8 leading-relaxed">
            Your NARTDI account has been created. Redirecting you to login...
          </p>
          <Link
            to="/auth/login"
            className="inline-flex items-center gap-2 text-sm text-amber-600 font-bold hover:text-amber-700 transition-colors"
          >
            Go to Login <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex font-sans antialiased text-stone-900">
      {/* ── Left Panel (Branding) ── */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 bg-gradient-to-br from-stone-900 via-stone-900 to-stone-800 overflow-hidden">

        <Link to="/" className="relative flex items-center gap-3 w-fit">
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-lg">
            <img src={logoUrl} alt="NARTDI" className="w-full h-full object-contain" />
          </div>
          <span className="text-white font-extrabold text-xl tracking-tight">NARTDI</span>
        </Link>

        <div className="relative space-y-6">
          <div className="w-12 h-1 bg-emerald-400 rounded-full" />
          <h2 className="text-white text-4xl font-black leading-tight">
            Start your<br />
            <span className="text-emerald-400">journey</span> into<br />
            beekeeping.
          </h2>
          <p className="text-stone-400 text-base leading-relaxed max-w-sm">
            Join hundreds of participants benefiting from NARTDI's structured, expert-led apiculture training.
          </p>
        </div>

        <div className="relative flex flex-col gap-3">
          {[
            { label: 'Free to join', icon: '🆓' },
            { label: 'Instant access after registration', icon: '⚡' },
            { label: 'Certificate upon completion', icon: '🎓' },
          ].map((f) => (
            <div key={f.label} className="flex items-center gap-3">
              <span className="text-base">{f.icon}</span>
              <span className="text-stone-300 text-sm font-medium">{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right Panel (Form) ── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-stone-50 p-6 relative overflow-hidden">
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-emerald-100/40 rounded-full blur-[100px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm relative z-10"
        >
          {/* Mobile logo */}
          <Link to="/" className="flex lg:hidden items-center gap-3 mb-10">
            <div className="w-9 h-9 rounded-xl bg-stone-900 flex items-center justify-center shadow-lg">
              <img src={logoUrl} alt="NARTDI" className="w-full h-full object-contain" />
            </div>
            <span className="text-stone-900 font-extrabold text-lg tracking-tight">NARTDI</span>
          </Link>

          <div className="mb-8">
            <h1 className="text-3xl font-black text-stone-900 tracking-tight mb-1">Create an account</h1>
            <p className="text-stone-500 text-sm font-medium">Join the NARTDI beekeeping community</p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                key="err"
                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                animate={{ opacity: 1, height: 'auto', marginBottom: 20 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3 text-red-600 text-sm font-medium overflow-hidden"
              >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleRegister} className="space-y-5">
            {/* Name */}
            <div className="space-y-1.5">
              <label htmlFor="reg-name" className="text-xs font-bold text-stone-500 uppercase tracking-widest">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400 pointer-events-none" />
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Juan dela Cruz"
                  className="w-full pl-11 pr-4 py-3.5 bg-white border border-stone-200 rounded-xl text-sm font-medium placeholder:text-stone-300 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="reg-email" className="text-xs font-bold text-stone-500 uppercase tracking-widest">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400 pointer-events-none" />
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-11 pr-4 py-3.5 bg-white border border-stone-200 rounded-xl text-sm font-medium placeholder:text-stone-300 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label htmlFor="reg-password" className="text-xs font-bold text-stone-500 uppercase tracking-widest">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400 pointer-events-none" />
                <input
                  id="reg-password"
                  type={showPw ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  className="w-full pl-11 pr-12 py-3.5 bg-white border border-stone-200 rounded-xl text-sm font-medium placeholder:text-stone-300 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPw ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                </button>
              </div>
              {password.length > 0 && password.length < 6 && (
                <p className="text-xs text-red-500 font-medium pl-1">Password must be at least 6 characters</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || password.length < 6}
              className="w-full bg-stone-900 hover:bg-stone-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-stone-900/15 hover:shadow-stone-900/25 hover:-translate-y-0.5 flex items-center justify-center gap-2 group mt-2"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-stone-500">
            Already have an account?{' '}
            <Link to="/auth/login" className="font-bold text-emerald-600 hover:text-emerald-700 transition-colors">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
