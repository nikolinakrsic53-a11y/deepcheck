import ProblemCard from './ProblemCard';

export default function MyProblemsList({ problems }) {
  if (!problems?.length) {
    return (
      <div className='bg-white border border-gray-200 rounded-2xl shadow-sm p-8 text-center'>
        <h3 className='text-sm font-semibold text-gray-900'>
          No problems submitted
        </h3>
        <p className='text-sm text-gray-600 mt-1'>
          Submit your first problem from the Home page.
        </p>
      </div>
    );
  }

  return (
    <div className='grid grid-cols-1 gap-5'>
      {problems.map((p) => (
        <ProblemCard key={p.id} problem={p} />
      ))}
    </div>
  );
}
