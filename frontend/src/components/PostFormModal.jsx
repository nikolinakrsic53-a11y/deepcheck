import { useEffect, useMemo, useState } from 'react';
import { Image as ImageIcon, Save } from 'lucide-react';
import Modal from './Modal';

const CATEGORIES = ['TIP', 'EXAMPLE', 'SOLUTION', 'ANALYSIS', 'NEWS', 'OTHER'];

export default function PostFormModal({
  open,
  mode, // 'create' | 'edit'
  initialPost, // post object for edit
  isLoading,
  error,
  onClose,
  onSubmit,
}) {
  const isEdit = mode === 'edit';

  const initial = useMemo(() => {
    return {
      title: initialPost?.title || '',
      description: initialPost?.description || '',
      category: initialPost?.category || 'OTHER',
      imageFile: null,
    };
  }, [initialPost]);

  const [title, setTitle] = useState(initial.title);
  const [description, setDescription] = useState(initial.description);
  const [category, setCategory] = useState(initial.category);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(initialPost?.imageUrl || '');

  useEffect(() => {
    if (!open) return;
    setTitle(initial.title);
    setDescription(initial.description);
    setCategory(initial.category);
    setImageFile(null);
    setPreview(initialPost?.imageUrl || '');
  }, [open, initial, initialPost]);

  const handleFile = (file) => {
    setImageFile(file || null);
    if (!file) {
      setPreview(initialPost?.imageUrl || '');
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  const submit = async (e) => {
    e.preventDefault();
    await onSubmit({
      title,
      description,
      category,
      imageFile,
    });
  };

  return (
    <Modal
      open={open}
      title={isEdit ? 'Edit post' : 'Create post'}
      onClose={onClose}
    >
      {error && (
        <div className='mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700'>
          {error}
        </div>
      )}

      <form onSubmit={submit} className='space-y-4'>
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Title
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className='w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
            placeholder='Enter post title'
            required
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className='w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white'
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className='w-full min-h-32 rounded-xl border border-gray-300 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
            placeholder='Write the post content...'
            required
          />
        </div>

        <div>
          <label className='block text-sm font-medium text-gray-700 mb-1'>
            Image (optional)
          </label>

          <div className='flex items-center gap-3'>
            <label className='inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-300 hover:bg-gray-50 cursor-pointer text-sm'>
              <ImageIcon className='w-4 h-4' />
              Choose file
              <input
                type='file'
                accept='image/*'
                className='hidden'
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </label>

            {imageFile && (
              <button
                type='button'
                onClick={() => handleFile(null)}
                className='text-sm text-gray-600 hover:underline'
              >
                Remove
              </button>
            )}
          </div>

          {preview && (
            <div className='mt-3'>
              <img
                src={preview}
                alt='Preview'
                className='w-full max-h-64 object-cover rounded-xl border border-gray-200'
              />
            </div>
          )}
        </div>

        <div className='flex items-center justify-end gap-2 pt-2'>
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
            {isLoading ? 'Saving...' : isEdit ? 'Save changes' : 'Create'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
