import { create } from 'zustand';
import { api } from '../lib/api';

const toProblemFormData = ({ title, description, imageFile }) => {
  const fd = new FormData();
  if (title !== undefined) fd.append('title', title);
  if (description !== undefined) fd.append('description', description);
  if (imageFile) fd.append('image', imageFile);
  return fd;
};

export const useProblemsStore = create((set, get) => ({
  problems: [],
  activeProblem: null,
  isLoading: false,
  error: null,

  clearError: () => set({ error: null }),

  listProblems: async (resolved /* 'true' | 'false' | undefined */) => {
    set({ isLoading: true, error: null });
    try {
      const qs = resolved ? `?resolved=${encodeURIComponent(resolved)}` : '';
      const data = await api.get(`/api/problems${qs}`);
      set({ problems: data.problems, isLoading: false });
      return data.problems;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },

  getProblem: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.get(`/api/problems/${id}`);
      set({ activeProblem: data.problem, isLoading: false });
      return data.problem;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },

  createProblem: async ({ title, description, imageFile }) => {
    set({ isLoading: true, error: null });
    try {
      const fd = toProblemFormData({ title, description, imageFile });
      const data = await api.postForm('/api/problems', fd);

      set({ problems: [data.problem, ...get().problems], isLoading: false });
      return data.problem;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },

  updateProblem: async (id, { title, description, imageFile }) => {
    set({ isLoading: true, error: null });
    try {
      const fd = toProblemFormData({ title, description, imageFile });
      const data = await api.putForm(`/api/problems/${id}`, fd);

      set({
        problems: get().problems.map((p) =>
          p.id === data.problem.id ? data.problem : p,
        ),
        activeProblem:
          get().activeProblem?.id === data.problem.id
            ? data.problem
            : get().activeProblem,
        isLoading: false,
      });

      return data.problem;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },

  deleteProblem: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await api.del(`/api/problems/${id}`);
      set({
        problems: get().problems.filter((p) => p.id !== id),
        activeProblem:
          get().activeProblem?.id === id ? null : get().activeProblem,
        isLoading: false,
      });
      return true;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },

  // admin-only: PATCH /api/problems/:id/resolve with JSON { solution }
  resolveProblem: async (id, solution) => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.patchJson(`/api/problems/${id}/resolve`, {
        solution,
      });

      set({
        problems: get().problems.map((p) =>
          p.id === data.problem.id ? data.problem : p,
        ),
        activeProblem:
          get().activeProblem?.id === data.problem.id
            ? data.problem
            : get().activeProblem,
        isLoading: false,
      });

      return data.problem;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },

  unresolveProblem: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.patchJson(`/api/problems/${id}/unresolve`, {});

      set({
        problems: get().problems.map((p) =>
          p.id === data.problem.id ? data.problem : p,
        ),
        activeProblem:
          get().activeProblem?.id === data.problem.id
            ? data.problem
            : get().activeProblem,
        isLoading: false,
      });

      return data.problem;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },
}));
