import { useEffect, useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, FileText, AlertTriangle } from 'lucide-react';

import { usePostsStore } from '../stores/posts.store';
import PostFormModal from './PostFormModal';

export default function AdminPostsPanel() {
  const posts = usePostsStore((s) => s.posts);
  const listPosts = usePostsStore((s) => s.listPosts);
  const createPost = usePostsStore((s) => s.createPost);
  const updatePost = usePostsStore((s) => s.updatePost);
  const deletePost = usePostsStore((s) => s.deletePost);
  const isLoading = usePostsStore((s) => s.isLoading);
  const error = usePostsStore((s) => s.error);
  const clearError = usePostsStore((s) => s.clearError);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    listPosts();
  }, [listPosts]);

  const openCreate = () => {
    clearError();
    setSelectedPost(null);
    setModalMode('create');
    setModalOpen(true);
  };

  const openEdit = (post) => {
    clearError();
    setSelectedPost(post);
    setModalMode('edit');
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedPost(null);
  };

  const handleSubmit = async (payload) => {
    clearError();
    if (modalMode === 'create') {
      await createPost(payload);
      closeModal();
      return;
    }
    await updatePost(selectedPost.id, payload);
    closeModal();
  };

  const handleDelete = async (post) => {
    const ok = confirm(`Delete "${post.title}"?`);
    if (!ok) return;

    clearError();
    await deletePost(post.id);
  };

  const emptyState = useMemo(() => posts.length === 0, [posts.length]);

  return (
    <div className='space-y-4'>
      {error && (
        <div className='rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700'>
          {error}
        </div>
      )}

      <div className='bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden'>
        <div className='px-5 py-4 border-b border-gray-200 flex items-center justify-between gap-3'>
          <div className='flex items-center gap-2'>
            <FileText className='w-5 h-5 text-gray-700' />
            <h2 className='text-base font-semibold text-gray-900'>All posts</h2>
            {isLoading && (
              <span className='text-xs text-gray-500 ml-2'>Loading...</span>
            )}
          </div>

          <button
            onClick={openCreate}
            className='inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 text-white px-4 py-2.5 text-sm font-semibold hover:bg-blue-700 transition'
          >
            <Plus className='w-4 h-4' />
            New post
          </button>
        </div>

        {emptyState ? (
          <div className='p-8 text-center'>
            <div className='mx-auto w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center'>
              <AlertTriangle className='w-6 h-6 text-gray-600' />
            </div>
            <h3 className='mt-3 text-sm font-semibold text-gray-900'>
              No posts yet
            </h3>
            <p className='mt-1 text-sm text-gray-600'>
              Create your first post to populate the blog.
            </p>
            <button
              onClick={openCreate}
              className='mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 text-white px-4 py-2.5 text-sm font-semibold hover:bg-blue-700 transition'
            >
              <Plus className='w-4 h-4' />
              Create post
            </button>
          </div>
        ) : (
          <div className='divide-y divide-gray-200'>
            {posts.map((p) => (
              <div
                key={p.id}
                className='p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'
              >
                <div className='min-w-0'>
                  <div className='flex items-center gap-2 flex-wrap'>
                    <h3 className='font-semibold text-gray-900 truncate'>
                      {p.title}
                    </h3>
                    <span className='text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700'>
                      {p.category}
                    </span>
                    <span className='text-xs text-gray-500'>
                      {new Date(p.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <p className='text-sm text-gray-600 mt-1'>
                    {p.description?.length > 160
                      ? p.description.slice(0, 160) + '…'
                      : p.description}
                  </p>
                </div>

                <div className='flex items-center gap-2 shrink-0'>
                  <button
                    onClick={() => openEdit(p)}
                    className='inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-300 text-sm font-medium hover:bg-gray-50 transition'
                  >
                    <Pencil className='w-4 h-4' />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(p)}
                    className='inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-red-200 text-sm font-medium text-red-700 hover:bg-red-50 transition'
                  >
                    <Trash2 className='w-4 h-4' />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <PostFormModal
        open={modalOpen}
        mode={modalMode}
        initialPost={selectedPost}
        isLoading={isLoading}
        error={error}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
