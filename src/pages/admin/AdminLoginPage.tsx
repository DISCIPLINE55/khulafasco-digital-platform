import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCMS } from '@/contexts/CMSContext';
import { SCHOOL } from '@/data/school';
import { Loader2, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

const AdminLoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useCMS();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const ok = await login(email, password);
    if (ok) {
      toast.success('Welcome back!');
      navigate('/admin');
    } else {
      toast.error('Invalid email or password. Please contact IT support if you need access.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <img src={SCHOOL.crestUrl} alt="School Crest" className="h-16 w-auto object-contain mb-4" />
          <h1 className="text-lg font-bold text-foreground text-center">{SCHOOL.name}</h1>
          <p className="text-xs text-muted-foreground mt-1">Admin Portal — Secure Access</p>
        </div>

        {/* Card */}
        <div className="bg-white border border-border rounded-xl p-7 shadow-card">
          <div className="flex items-center gap-2 mb-5">
            <ShieldCheck size={16} className="text-school-green" />
            <h2 className="font-semibold text-sm">Sign in to Admin Dashboard</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Email Address</label>
              <input
                type="email" required value={email} onChange={e => setEmail(e.target.value)}
                className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                placeholder="admin@akais.edu.gh"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 pr-10"
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-school-green text-white py-2.5 rounded font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-70">
              {loading && <Loader2 size={14} className="animate-spin" />}
              Sign In
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Having trouble? Contact{' '}
                <a href="mailto:info@akais.edu.gh" className="text-school-green hover:underline">
                  IT Support
                </a>
              </p>
              <a
                href="/admin/reset-password"
                className="text-xs text-school-green hover:underline font-medium"
              >
                Forgot password?
              </a>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          © {new Date().getFullYear()} {SCHOOL.shortName}. Authorized Access Only.
        </p>
      </div>
    </div>
  );
};

export default AdminLoginPage;
