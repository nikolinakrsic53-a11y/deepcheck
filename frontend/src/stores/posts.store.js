import { create } from 'zustand';
import { api } from '../lib/api';

const toPostFormData = ({ title, description, category, imageFile }) => {
  const fd = new FormData();
  if (title !== undefined) fd.append('title', title);
  if (description !== undefined) fd.append('description', description);
  if (category !== undefined) fd.append('category', category);
  if (imageFile) fd.append('image', imageFile);
  return fd;
};

export const usePostsStore = create((set, get) => ({
  posts: [],
  activePost: null,
  isLoading: false,
  error: null,

  clearError: () => set({ error: null }),

  listPosts: async (category) => {
    set({ isLoading: true, error: null });
    try {
      const qs = category ? `?category=${encodeURIComponent(category)}` : '';
      const data = await api.get(`/api/posts${qs}`);
      set({ posts: data.posts, isLoading: false });
      return data.posts;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },

  getPost: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.get(`/api/posts/${id}`);
      set({ activePost: data.post, isLoading: false });
      return data.post;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },

  createPost: async ({ title, description, category, imageFile }) => {
    set({ isLoading: true, error: null });
    try {
      const fd = toPostFormData({ title, description, category, imageFile });
      const data = await api.postForm('/api/posts', fd);

      set({ posts: [data.post, ...get().posts], isLoading: false });
      return data.post;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },

  updatePost: async (id, { title, description, category, imageFile }) => {
    set({ isLoading: true, error: null });
    try {
      const fd = toPostFormData({ title, description, category, imageFile });
      const data = await api.putForm(`/api/posts/${id}`, fd);

      set({
        posts: get().posts.map((p) => (p.id === data.post.id ? data.post : p)),
        activePost:
          get().activePost?.id === data.post.id ? data.post : get().activePost,
        isLoading: false,
      });

      return data.post;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },

  deletePost: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await api.del(`/api/posts/${id}`);
      set({
        posts: get().posts.filter((p) => p.id !== id),
        activePost: get().activePost?.id === id ? null : get().activePost,
        isLoading: false,
      });
      return true;
    } catch (e) {
      set({ error: e.message, isLoading: false });
      throw e;
    }
  },
}));
