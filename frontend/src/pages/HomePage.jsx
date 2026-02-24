import { useEffect, useMemo, useState } from 'react';

import { useAuthStore } from '../stores/auth.store';
import { usePostsStore } from '../stores/posts.store';
import { useProblemsStore } from '../stores/problems.store';

import HomeHeader from '../components/HomeHeader';
import PostList from '../components/PostList';
import ProblemFormModal from '../components/ProblemFormModal';

export default function HomePage() {
  const user = useAuthStore((s) => s.user);

  const posts = usePostsStore((s) => s.posts);
  const postsLoading = usePostsStore((s) => s.isLoading);
  const postsError = usePostsStore((s) => s.error);
  const listPosts = usePostsStore((s) => s.listPosts);

  const createProblem = useProblemsStore((s) => s.createProblem);
  const problemsLoading = useProblemsStore((s) => s.isLoading);
  const problemsError = useProblemsStore((s) => s.error);
  const clearProblemsError = useProblemsStore((s) => s.clearError);

  const [problemModalOpen, setProblemModalOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    listPosts();
  }, [listPosts]);

  const showProblemButton = useMemo(() => {
    return !!user && user.role === 'USER';
  }, [user]);

  const openProblemModal = () => {
    setSuccessMsg('');
    clearProblemsError();
    setProblemModalOpen(true);
  };

  const closeProblemModal = () => {
    setProblemModalOpen(false);
  };

  const submitProblem = async ({ title, description, imageFile }) => {
    await createProblem({ title, description, imageFile });
    setProblemModalOpen(false);
    setSuccessMsg('Your problem was submitted. An admin will review it soon.');
  };

  return (
    <div className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6'>
      <HomeHeader
        showProblemButton={showProblemButton}
        onOpenProblem={openProblemModal}
      />

      {successMsg && (
        <div className='rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700'>
          {successMsg}
        </div>
      )}

      {postsError && (
        <div className='rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700'>
          {postsError}
        </div>
      )}

      {postsLoading ? (
        <div className='bg-white border border-gray-200 rounded-2xl shadow-sm p-8 text-center text-sm text-gray-600'>
          Loading posts...
        </div>
      ) : (
        <PostList posts={posts} />
      )}

      <ProblemFormModal
        open={problemModalOpen}
        isLoading={problemsLoading}
        error={problemsError}
        onClose={closeProblemModal}
        onSubmit={submitProblem}
      />
    </div>
  );
}
