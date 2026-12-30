import { supabase, isSupabaseConfigured } from './supabase.js';

export const login = async (email, password) => {
  if (!isSupabaseConfigured) {
    return { ok: false, error: 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.' };
  }
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
};

export const logout = async () => {
  if (!isSupabaseConfigured) return;
  await supabase.auth.signOut();
};