import { create } from 'zustand';
import { User } from '../../types';
import { authService } from '../../services/authService';
import { supabase } from '../supabase';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  signIn: (user: User) => void;
  signOut: () => Promise<void>;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  signIn: (user) => set({ user }),
  signOut: async () => {
    await authService.logout();
    set({ user: null });
  },
  initialize: async () => {
    try {
      const user = await authService.getCurrentUser();
      set({ user, isLoading: false });

      // Listen for auth changes
      supabase.auth.onAuthStateChange(async (_event, session) => {
        if (session?.user) {
          set({
            user: {
              id: session.user.id,
              email: session.user.email || '',
              name: session.user.user_metadata?.name || 'User',
              role: session.user.user_metadata?.role || 'STAFF',
              createdAt: new Date(session.user.created_at),
            },
            isLoading: false
          });
        } else {
          set({ user: null, isLoading: false });
        }
      });
    } catch (error) {
      set({ user: null, isLoading: false });
    }
  },
}));
