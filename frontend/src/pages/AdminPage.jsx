import { useState } from 'react';

import AdminPostsPanel from '../components/AdminPostsPanel';
import AdminProblemsPanel from '../components/AdminProblemsPanel';

const Tabs = {
  POSTS: 'posts',
  PROBLEMS: 'problems',
};

export default function AdminPage() {
  const [tab, setTab] = useState(Tabs.POSTS);

  return (
    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
      {/* Header */}
      <div className='flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4'>
        <div>
          <h1 className='text-2xl font-bold text-gray-900'>Admin</h1>
          <p className='text-sm text-gray-600 mt-1'>
            Manage posts and review user-submitted problems.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className='mt-6'>
        <div className='inline-flex rounded-xl border border-gray-200 bg-white p-1'>
          <button
            onClick={() => setTab(Tabs.POSTS)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition ${
              tab === Tabs.POSTS
                ? 'bg-gray-100 text-gray-900'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Posts
          </button>

          <button
            onClick={() => setTab(Tabs.PROBLEMS)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition ${
              tab === Tabs.PROBLEMS
                ? 'bg-gray-100 text-gray-900'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Problems
          </button>
        </div>
      </div>

      {/* Content */}
      <div className='mt-6'>
        {tab === Tabs.POSTS && <AdminPostsPanel />}
        {tab === Tabs.PROBLEMS && <AdminProblemsPanel />}
      </div>
    </div>
  );
}
