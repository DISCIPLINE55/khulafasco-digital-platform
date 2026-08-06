// Service: Auth — business logic wrapping AuthRepository
import AuthRepository from '@/repositories/AuthRepository';
import type { SessionUser, AuthResult } from '@/repositories/AuthRepository';

export type { SessionUser, AuthResult };

const AuthService = {
  async signIn(email: string, password: string): Promise<{ user: SessionUser | null; error?: string }> {
    if (!email || !password) return { user: null, error: 'Email and password are required.' };
    return AuthRepository.signIn(email, password);
  },

  async signOut(): Promise<void> {
    return AuthRepository.signOut();
  },

  async restoreSession(): Promise<{ user: SessionUser | null }> {
    return AuthRepository.getSession();
  },

  async requestPasswordReset(email: string): Promise<AuthResult> {
    if (!email) return { ok: false, error: 'Email is required.' };
    return AuthRepository.requestPasswordReset(email);
  },

  async updatePassword(newPassword: string): Promise<AuthResult> {
    if (!newPassword || newPassword.length < 8) {
      return { ok: false, error: 'Password must be at least 8 characters.' };
    }
    return AuthRepository.updatePassword(newPassword);
  },

  onAuthStateChange: AuthRepository.onAuthStateChange,
};

export default AuthService;
