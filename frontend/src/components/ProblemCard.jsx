import { Calendar } from 'lucide-react';
import ProblemStatusBadge from './ProblemStatusBadge';

export default function ProblemCard({ problem }) {
  return (
    <div className='bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden'>
      {problem.imageUrl && (
        <img
          src={problem.imageUrl}
          alt={problem.title}
          className='w-full h-44 object-cover'
        />
      )}

      <div className='p-5'>
        <div className='flex items-start justify-between gap-3'>
          <div className='min-w-0'>
            <h3 className='text-base font-semibold text-gray-900'>
              {problem.title}
            </h3>

            <div className='mt-1 flex items-center gap-2 text-xs text-gray-500'>
              <span className='inline-flex items-center gap-1'>
                <Calendar className='w-3.5 h-3.5' />
                {problem.createdAt
                  ? new Date(problem.createdAt).toLocaleDateString()
                  : ''}
              </span>
            </div>
          </div>

          <ProblemStatusBadge isResolved={problem.isResolved} />
        </div>

        <p className='text-sm text-gray-600 mt-3 whitespace-pre-wrap'>
          {problem.description}
        </p>

        {problem.isResolved && problem.solution && (
          <div className='mt-4 rounded-xl border border-gray-200 bg-gray-50 p-4'>
            <p className='text-sm font-semibold text-gray-900'>Admin answer</p>
            <p className='text-sm text-gray-700 mt-1 whitespace-pre-wrap'>
              {problem.solution}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
