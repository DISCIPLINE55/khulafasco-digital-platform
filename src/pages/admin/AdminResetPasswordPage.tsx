import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SCHOOL } from '@/data/school';
import { Loader2, ShieldCheck, Eye, EyeOff, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import AuthService from '@/services/AuthService';
import { supabase } from '@/db/supabase';
import PageMeta from '@/components/common/PageMeta';

type Mode = 'request' | 'update';

const AdminResetPasswordPage: React.FC = () => {
  const [mode, setMode] = useState<Mode>('request');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();

  // Detect if we arrived via a password-reset magic link (hash contains type=recovery)
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.includes('type=recovery')) {
      setMode('update');
    }
  }, []);

  // Also listen for Supabase PASSWORD_RECOVERY event
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') setMode('update');
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = await AuthService.requestPasswordReset(email);
    if (result.ok) {
      setSent(true);
      toast.success('Reset link sent — check your email.');
    } else {
      toast.error(result.error ?? 'Failed to send reset email.');
    }
    setLoading(false);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      toast.error('Passwords do not match.');
      return;
    }
    setLoading(true);
    const result = await AuthService.updatePassword(password);
    if (result.ok) {
      toast.success('Password updated successfully.');
      navigate('/admin');
    } else {
      toast.error(result.error ?? 'Failed to update password.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <PageMeta title="Reset Password" description="Reset your AKAIS admin portal password." />
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <img src={SCHOOL.crestUrl} alt="School Crest" className="h-16 w-auto object-contain mb-4" />
          <h1 className="text-lg font-bold text-foreground text-center">{SCHOOL.name}</h1>
          <p className="text-xs text-muted-foreground mt-1">Admin Portal — Password Reset</p>
        </div>

        <div className="bg-white border border-border rounded-xl p-7 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <ShieldCheck size={16} className="text-school-green" />
            <h2 className="font-semibold text-sm">
              {mode === 'request' ? 'Request Password Reset' : 'Set New Password'}
            </h2>
          </div>

          {mode === 'request' ? (
            sent ? (
              <div className="flex flex-col items-center py-6 text-center gap-3">
                <CheckCircle size={36} className="text-school-green" />
                <p className="text-sm font-medium">Reset link sent!</p>
                <p className="text-xs text-muted-foreground max-w-xs">
                  Check your inbox for a password reset link. It expires in 1 hour.
                </p>
                <button
                  onClick={() => navigate('/admin/login')}
                  className="mt-2 text-xs text-school-green font-medium hover:underline"
                >
                  Back to login
                </button>
              </div>
            ) : (
              <form onSubmit={handleRequest} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Email Address</label>
                  <input
                    type="email" required value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="admin@akais.edu.gh"
                  />
                </div>
                <button
                  type="submit" disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 bg-school-green text-white py-2.5 rounded font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-70"
                >
                  {loading && <Loader2 size={14} className="animate-spin" />}
                  Send Reset Link
                </button>
                <p className="text-center text-xs">
                  <button type="button" onClick={() => navigate('/admin/login')} className="text-school-green hover:underline">
                    Back to login
                  </button>
                </p>
              </form>
            )
          ) : (
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">New Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'} required value={password}
                    onChange={e => setPassword(e.target.value)}
                    minLength={8}
                    className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 pr-10"
                    placeholder="At least 8 characters"
                  />
                  <button type="button" onClick={() => setShowPass(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Confirm Password</label>
                <input
                  type={showPass ? 'text' : 'password'} required value={confirm}
                  onChange={e => setConfirm(e.target.value)}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="Repeat password"
                />
              </div>
              <button
                type="submit" disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-school-green text-white py-2.5 rounded font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-70"
              >
                {loading && <Loader2 size={14} className="animate-spin" />}
                Update Password
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          © {new Date().getFullYear()} {SCHOOL.shortName}. Authorized Access Only.
        </p>
      </div>
    </div>
  );
};

export default AdminResetPasswordPage;
