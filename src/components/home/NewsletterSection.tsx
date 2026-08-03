import React, { useState } from 'react';
import { Mail, Loader2, CheckCircle } from 'lucide-react';
import { useCMS } from '@/contexts/CMSContext';
import { toast } from 'sonner';

const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const { subscribeNewsletter } = useCMS();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    await new Promise(r => setTimeout(r, 600));

    const success = subscribeNewsletter(email.trim());
    if (success) {
      setSubscribed(true);
      setEmail('');
      toast.success('Thank you for subscribing to our newsletter!');
    } else {
      toast.info('This email is already subscribed.');
    }
    setLoading(false);
  };

  return (
    <section className="bg-school-green py-14">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-start gap-4 max-w-lg">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
              <Mail size={18} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-bold text-white">Subscribe to Our Newsletter</h2>
              <p className="text-white/80 text-sm mt-1 leading-relaxed">
                Stay updated with the latest news, events and important announcements from our school.
              </p>
            </div>
          </div>

          {subscribed ? (
            <div className="flex items-center gap-2 text-white">
              <CheckCircle size={20} />
              <span className="font-medium">You're subscribed! Thank you.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full md:w-auto md:min-w-96">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 px-4 py-2.5 rounded border border-white/30 bg-white/10 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/40 text-sm"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 bg-white text-school-green px-6 py-2.5 rounded font-semibold text-sm hover:bg-white/90 transition-colors disabled:opacity-70 shrink-0"
              >
                {loading ? <Loader2 size={14} className="animate-spin" /> : null}
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
