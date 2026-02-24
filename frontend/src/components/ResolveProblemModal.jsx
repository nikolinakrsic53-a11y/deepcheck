import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import Modal from './Modal';

export default function ResolveProblemModal({
  open,
  problem,
  isLoading,
  error,
  onClose,
  onSubmit, // (solutionText) => Promise
}) {
  const [solution, setSolution] = useState('');

  useEffect(() => {
    if (!open) return;
    setSolution('');
  }, [open, problem]);

  const submit = async (e) => {
    e.preventDefault();
    await onSubmit(solution);
  };

  return (
    <Modal open={open} title='Resolve problem' onClose={onClose}>
      {error && (
        <div className='mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700'>
          {error}
        </div>
      )}

      <div className='mb-4'>
        <p className='text-sm font-semibold text-gray-900'>{problem?.title}</p>
        <p className='text-sm text-gray-600 mt-1 whitespace-pre-wrap'>
          {problem?.description}
        </p>
      </div>

      <form onSubmit={submit} className='space-y-4'>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Solution
          </label>
          <textarea
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
            className='w-full min-h-40 rounded-xl border border-gray-300 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
            placeholder='Write your answer for the user...'
            required
          />
        </div>

        <div className='flex items-center justify-end gap-2'>
          <button
            type='button'
            onClick={onClose}
            className='px-4 py-2.5 rounded-xl border border-gray-300 text-sm font-medium hover:bg-gray-50 transition'
          >
            Cancel
          </button>

          <button
            type='submit'
            disabled={isLoading}
            className='inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed'
          >
            <Save className='w-4 h-4' />
            {isLoading ? 'Saving...' : 'Resolve'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
