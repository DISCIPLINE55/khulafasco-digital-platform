// Repository: Authentication — all Supabase auth calls live here
import { supabase } from '@/db/supabase';
import type { Profile } from '@/types/database.types';

export interface AuthResult {
  ok: boolean;
  error?: string;
}

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: 'super_admin' | 'content_admin';
  avatarUrl?: string;
}

const AuthRepository = {
  /** Sign in with email + password. Returns resolved session user or null. */
  async signIn(email: string, password: string): Promise<{ user: SessionUser | null; error?: string }> {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.session) return { user: null, error: error?.message ?? 'Sign-in failed' };
    const profile = await AuthRepository.fetchProfile(data.session.user.id);
    return {
      user: {
        id: data.session.user.id,
        email: data.session.user.email ?? email,
        name: profile?.full_name ?? email,
        role: profile?.role === 'super_admin' ? 'super_admin' : 'content_admin',
        avatarUrl: profile?.avatar_url ?? undefined,
      },
    };
  },

  /** Sign out the current session. */
  async signOut(): Promise<void> {
    await supabase.auth.signOut();
  },

  /** Restore session from stored token. */
  async getSession(): Promise<{ user: SessionUser | null }> {
    const { data } = await supabase.auth.getSession();
    if (!data.session?.user) return { user: null };
    const profile = await AuthRepository.fetchProfile(data.session.user.id);
    return {
      user: {
        id: data.session.user.id,
        email: data.session.user.email ?? '',
        name: profile?.full_name ?? data.session.user.email ?? '',
        role: profile?.role === 'super_admin' ? 'super_admin' : 'content_admin',
        avatarUrl: profile?.avatar_url ?? undefined,
      },
    };
  },

  /** Send password-reset email via Supabase Auth. */
  async requestPasswordReset(email: string): Promise<AuthResult> {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/admin/reset-password`,
    });
    return { ok: !error, error: error?.message };
  },

  /** Update password for current user (used after redirect from reset email). */
  async updatePassword(newPassword: string): Promise<AuthResult> {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    return { ok: !error, error: error?.message };
  },

  /** Fetch the profile row for a given auth user id. */
  async fetchProfile(userId: string): Promise<Profile | null> {
    const { data } = await supabase
      .from('profiles')
      .select('id, full_name, role, avatar_url, phone, email, is_active')
      .eq('id', userId)
      .maybeSingle();
    return data as Profile | null;
  },

  /** Subscribe to auth state changes. Returns unsubscribe function. */
  onAuthStateChange(callback: (user: SessionUser | null) => void): () => void {
    const { data } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!session?.user) {
        callback(null);
        return;
      }
      const profile = await AuthRepository.fetchProfile(session.user.id);
      callback({
        id: session.user.id,
        email: session.user.email ?? '',
        name: profile?.full_name ?? session.user.email ?? '',
        role: profile?.role === 'super_admin' ? 'super_admin' : 'content_admin',
        avatarUrl: profile?.avatar_url ?? undefined,
      });
    });
    return () => data.subscription.unsubscribe();
  },
};

export default AuthRepository;
