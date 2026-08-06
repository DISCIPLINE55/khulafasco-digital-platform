// Service: Notification — wraps newsletter_subscriptions + contact_messages
import { supabase } from '@/db/supabase';
import type { ContactSubmission } from '@/contexts/CMSContext';

const NotificationService = {
  async subscribeNewsletter(email: string): Promise<{ ok: boolean; duplicate?: boolean }> {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false };
    }
    const { error } = await supabase
      .from('newsletter_subscriptions')
      .insert({ email, is_active: true });
    if (error) {
      // Postgres unique violation code
      if (error.code === '23505') return { ok: false, duplicate: true };
      return { ok: false };
    }
    return { ok: true };
  },

  async submitContactMessage(
    data: Omit<ContactSubmission, 'id' | 'submittedAt'>,
  ): Promise<boolean> {
    const { error } = await supabase.from('contact_messages').insert({
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      subject: data.subject,
      message: data.message,
      status: 'new',
      is_active: true,
    });
    return !error;
  },

  async listContactMessages(limit = 100): Promise<ContactSubmission[]> {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('id, name, email, phone, subject, message, status, created_at')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error || !data) return [];
    return data.map(row => ({
      id: row.id,
      name: row.name,
      email: row.email,
      phone: row.phone ?? undefined,
      subject: row.subject,
      message: row.message,
      status: row.status as ContactSubmission['status'],
      submittedAt: row.created_at,
    }));
  },
};

export default NotificationService;
