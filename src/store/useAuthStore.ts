import { create } from 'zustand';
import type { User, Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

interface AuthState {
    isAuthenticated: boolean;
    user: User | null;
    session: Session | null;
    setAuth: (session: Session | null) => void;
    logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
    isAuthenticated: false,
    user: null,
    session: null,

    setAuth: (session) => {
        set({
            isAuthenticated: !!session,
            session: session,
            user: session?.user ?? null,
        });
    },

    logout: async () => {
        await supabase.auth.signOut();
        set({ isAuthenticated: false, user: null, session: null });
    },
}));
