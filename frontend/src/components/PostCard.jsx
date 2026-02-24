import { Calendar, Tag } from 'lucide-react';

export default function PostCard({ post }) {
  return (
    <article className='bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden'>
      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt={post.title}
          className='w-full h-52 object-cover'
        />
      )}

      <div className='p-5'>
        <div className='flex items-center gap-2 flex-wrap'>
          <h3 className='text-lg font-semibold text-gray-900'>{post.title}</h3>

          <span className='inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700'>
            <Tag className='w-3.5 h-3.5' />
            {post.category}
          </span>

          <span className='inline-flex items-center gap-1 text-xs text-gray-500'>
            <Calendar className='w-3.5 h-3.5' />
            {post.createdAt
              ? new Date(post.createdAt).toLocaleDateString()
              : ''}
          </span>
        </div>

        <p className='text-sm text-gray-600 mt-2 whitespace-pre-wrap'>
          {post.description}
        </p>
      </div>
    </article>
  );
}
