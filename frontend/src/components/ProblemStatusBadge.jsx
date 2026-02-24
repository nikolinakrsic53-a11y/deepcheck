import { CheckCircle2, Clock } from 'lucide-react';

export default function ProblemStatusBadge({ isResolved }) {
  if (isResolved) {
    return (
      <span className='inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-green-50 text-green-700 border border-green-200'>
        <CheckCircle2 className='w-3.5 h-3.5' />
        Answered
      </span>
    );
  }

  return (
    <span className='inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200'>
      <Clock className='w-3.5 h-3.5' />
      In review
    </span>
  );
}
