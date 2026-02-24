import { create } from 'zustand';
import { api } from '../lib/api';

export const useAuthStore = create((set, get) => ({
  user: null,
  isLoading: false,
  error: null,

  isAuthenticated: () => !!get().user,
  isAdmin: () => get().user?.role === 'ADMIN',

  clearError: () => set({ error: null }),

  register: async ({ email, password, name }) => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.postJson('/api/auth/register', {
        email,
        password,
        name,
      });
      set({ user: data.user, isLoading: false });
      return data.user;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },

  login: async ({ email, password }) => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.postJson('/api/auth/login', { email, password });
      set({ user: data.user, isLoading: false });
      return data.user;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },

  logout: async () => {
    set({ isLoading: true, error: null });
    try {
      await api.postJson('/api/auth/logout', {});
      set({ user: null, isLoading: false });
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },

  me: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.get('/api/auth/me');
      set({ user: data.user, isLoading: false });
      return data.user;
    } catch (e) {
      set({ user: null, isLoading: false, error: null });
      return null;
    }
  },
}));
