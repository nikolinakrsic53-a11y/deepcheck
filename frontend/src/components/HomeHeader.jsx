import { AlertCircle } from 'lucide-react';

export default function HomeHeader({ showProblemButton, onOpenProblem }) {
  return (
    <div className='bg-white border border-gray-200 rounded-2xl shadow-sm p-6'>
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
        <div>
          <h1 className='text-2xl font-bold text-gray-900'>DeepCheck Blog</h1>
          <p className='text-sm text-gray-600 mt-1'>
            Tips, examples and solutions for detecting and understanding
            deepfakes.
          </p>
        </div>

        {showProblemButton && (
          <button
            onClick={onOpenProblem}
            className='inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 text-white px-4 py-2.5 text-sm font-semibold hover:bg-blue-700 transition'
          >
            <AlertCircle className='w-4 h-4' />I have a problem
          </button>
        )}
      </div>
    </div>
  );
}
