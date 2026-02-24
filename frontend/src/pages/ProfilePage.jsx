import { useEffect, useMemo } from 'react';
import { useAuthStore } from '../stores/auth.store';
import { useProblemsStore } from '../stores/problems.store';
import MyProblemsList from '../components/MyProblemsList';

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user);

  const problems = useProblemsStore((s) => s.problems);
  const isLoading = useProblemsStore((s) => s.isLoading);
  const error = useProblemsStore((s) => s.error);
  const listProblems = useProblemsStore((s) => s.listProblems);

  useEffect(() => {
    listProblems(); // backend returns all -> we filter client-side
  }, [listProblems]);

  const myProblems = useMemo(() => {
    if (!user) return [];
    return (problems || []).filter((p) => p?.user?.id === user.id);
  }, [problems, user]);

  return (
    <div className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6'>
      <div className='bg-white border border-gray-200 rounded-2xl shadow-sm p-6'>
        <h1 className='text-2xl font-bold text-gray-900'>Profile</h1>
        <p className='text-sm text-gray-600 mt-1'>
          Logged in as <span className='font-semibold'>{user?.email}</span>
        </p>
      </div>

      <div className='flex items-end justify-between'>
        <div>
          <h2 className='text-lg font-semibold text-gray-900'>My problems</h2>
          <p className='text-sm text-gray-600 mt-1'>
            Track your submissions and see admin answers.
          </p>
        </div>
      </div>

      {error && (
        <div className='rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700'>
          {error}
        </div>
      )}

      {isLoading ? (
        <div className='bg-white border border-gray-200 rounded-2xl shadow-sm p-8 text-center text-sm text-gray-600'>
          Loading your problems...
        </div>
      ) : (
        <MyProblemsList problems={myProblems} />
      )}
    </div>
  );
}
