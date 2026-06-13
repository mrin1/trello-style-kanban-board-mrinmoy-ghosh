import { create } from "zustand";
import { supabase } from "@/lib/supabase";
import { AuthState } from "@/types/auth";

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,

  checkUser: async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    set({
      user: session?.user || null,
      token: session?.access_token || null,
    });
  },

  signUp: async ({ email, password, name }) => {
    set({ isLoading: true });

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
      },
    });

    set({ isLoading: false });

    if (error) return { success: false, error: error.message };
    return { success: true };
  },

  signIn: async ({ email, password }) => {
    set({ isLoading: true });

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    set({ isLoading: false });

    if (error) return { success: false, error: error.message };

    document.cookie = "crossx-auth-token=true; path=/; max-age=604800;";

    set({
      user: data.user,
      token: data.session?.access_token || null,
    });

    return { success: true };
  },

  signOut: async () => {
    await supabase.auth.signOut();

    document.cookie =
      "crossx-auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";

    set({
      user: null,
      token: null,
    });
  },

  resetPassword: async (email: string) => {
    set({ isLoading: true });

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    set({ isLoading: false });

    if (error) return { success: false, error: error.message };
    return { success: true };
  },

  updatePassword: async (newPassword: string) => {
    set({ isLoading: true });

    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    set({ isLoading: false });

    if (error) return { success: false, error: error.message };
    return { success: true };
  },
}));
