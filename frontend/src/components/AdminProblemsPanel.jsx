import { useEffect, useMemo, useState } from 'react';
import {
  HelpCircle,
  Download,
  CheckCircle2,
  Pencil,
  AlertTriangle,
} from 'lucide-react';

import { useProblemsStore } from '../stores/problems.store';
import ProblemStatusBadge from './ProblemStatusBadge';
import ResolveProblemModal from './ResolveProblemModal';

function downloadFromUrl(url, filename = 'problem-image') {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export default function AdminProblemsPanel() {
  const problems = useProblemsStore((s) => s.problems);
  const listProblems = useProblemsStore((s) => s.listProblems);
  const resolveProblem = useProblemsStore((s) => s.resolveProblem);
  const isLoading = useProblemsStore((s) => s.isLoading);
  const error = useProblemsStore((s) => s.error);
  const clearError = useProblemsStore((s) => s.clearError);

  const [resolveOpen, setResolveOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    listProblems();
  }, [listProblems]);

  const emptyState = useMemo(() => problems.length === 0, [problems.length]);

  const unresolvedCount = useMemo(
    () => problems.filter((p) => !p.isResolved).length,
    [problems],
  );

  const openResolve = (problem) => {
    clearError();
    setSelected(problem);
    setResolveOpen(true);
  };

  const closeResolve = () => {
    setResolveOpen(false);
    setSelected(null);
  };

  const submitResolve = async (solutionText) => {
    clearError();
    await resolveProblem(selected.id, solutionText);
    closeResolve();
  };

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
            <HelpCircle className='w-5 h-5 text-gray-700' />
            <h2 className='text-base font-semibold text-gray-900'>
              All problems
            </h2>
            {isLoading && (
              <span className='text-xs text-gray-500 ml-2'>Loading...</span>
            )}
          </div>

          <div className='text-xs text-gray-600'>
            Unresolved: <span className='font-semibold'>{unresolvedCount}</span>
          </div>
        </div>

        {emptyState ? (
          <div className='p-8 text-center'>
            <div className='mx-auto w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center'>
              <AlertTriangle className='w-6 h-6 text-gray-600' />
            </div>
            <h3 className='mt-3 text-sm font-semibold text-gray-900'>
              No problems yet
            </h3>
            <p className='mt-1 text-sm text-gray-600'>
              When users submit problems, they will appear here.
            </p>
          </div>
        ) : (
          <div className='divide-y divide-gray-200'>
            {problems.map((p) => (
              <div key={p.id} className='p-5 flex flex-col gap-4'>
                <div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3'>
                  <div className='min-w-0'>
                    <div className='flex items-center gap-2 flex-wrap'>
                      <h3 className='font-semibold text-gray-900'>{p.title}</h3>

                      <ProblemStatusBadge isResolved={p.isResolved} />

                      <span className='text-xs text-gray-500'>
                        {new Date(p.createdAt).toLocaleDateString()}
                      </span>

                      {p.user?.email && (
                        <span className='text-xs text-gray-500'>
                          • {p.user.email}
                        </span>
                      )}
                    </div>

                    <p className='text-sm text-gray-600 mt-2 whitespace-pre-wrap'>
                      {p.description}
                    </p>
                  </div>

                  <div className='flex items-center gap-2 shrink-0'>
                    {p.imageUrl && (
                      <button
                        onClick={() =>
                          downloadFromUrl(p.imageUrl, `problem-${p.id}-image`)
                        }
                        className='inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-300 text-sm font-medium hover:bg-gray-50 transition'
                      >
                        <Download className='w-4 h-4' />
                        Download image
                      </button>
                    )}

                    {!p.isResolved && (
                      <button
                        onClick={() => openResolve(p)}
                        className='inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition'
                      >
                        <Pencil className='w-4 h-4' />
                        Resolve
                      </button>
                    )}
                  </div>
                </div>

                {p.isResolved && p.solution && (
                  <div className='rounded-xl border border-gray-200 bg-gray-50 p-4'>
                    <div className='flex items-center gap-2 text-sm font-semibold text-gray-900'>
                      <CheckCircle2 className='w-4 h-4 text-green-600' />
                      Admin solution
                    </div>
                    <p className='text-sm text-gray-700 mt-2 whitespace-pre-wrap'>
                      {p.solution}
                    </p>
                  </div>
                )}

                {p.imageUrl && (
                  <div className='pt-1'>
                    <img
                      src={p.imageUrl}
                      alt='Problem attachment'
                      className='w-full max-h-64 object-cover rounded-xl border border-gray-200'
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <ResolveProblemModal
        open={resolveOpen}
        problem={selected}
        isLoading={isLoading}
        error={error}
        onClose={closeResolve}
        onSubmit={submitResolve}
      />
    </div>
  );
}
