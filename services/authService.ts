import { supabase } from '../lib/supabase';
import { User } from '../types';

// SERVICE LAYER
// Handles Authentication Business Logic using Supabase Auth

export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new Error(error.message);
    }

    if (!data.user) {
      throw new Error("Login failed");
    }

    return {
      id: data.user.id,
      email: data.user.email || '',
      name: data.user.user_metadata?.name || 'User',
      role: data.user.user_metadata?.role || 'STAFF',
      createdAt: new Date(data.user.created_at),
    };
  },

  register: async (name: string, email: string, password: string): Promise<User> => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          role: 'STAFF', // Default role
        },
      },
    });

    if (error) {
      throw new Error(error.message);
    }

    if (!data.user) {
      // If email confirmation is enabled, user might be null until confirmed, 
      // but usually data.user is returned with identites.
      // For this demo, we assume auto-confirm or return partial user.
      throw new Error("Registration failed or email confirmation required");
    }

    return {
      id: data.user.id,
      email: data.user.email || '',
      name: data.user.user_metadata?.name || name,
      role: data.user.user_metadata?.role || 'STAFF',
      createdAt: new Date(data.user.created_at),
    };
  },

  logout: async (): Promise<void> => {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
  },

  getCurrentUser: async (): Promise<User | null> => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) return null;

    return {
      id: session.user.id,
      email: session.user.email || '',
      name: session.user.user_metadata?.name || 'User',
      role: session.user.user_metadata?.role || 'STAFF',
      createdAt: new Date(session.user.created_at),
    };
  }
};
