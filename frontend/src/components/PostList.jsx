import PostCard from './PostCard';

export default function PostList({ posts }) {
  if (!posts?.length) {
    return (
      <div className='bg-white border border-gray-200 rounded-2xl shadow-sm p-8 text-center'>
        <h3 className='text-sm font-semibold text-gray-900'>No posts yet</h3>
        <p className='text-sm text-gray-600 mt-1'>
          Posts will appear here once admins publish them.
        </p>
      </div>
    );
  }

  return (
    <div className='grid grid-cols-1 gap-5'>
      {posts.map((p) => (
        <PostCard key={p.id} post={p} />
      ))}
    </div>
  );
}
