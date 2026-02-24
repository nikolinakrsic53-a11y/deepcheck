import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({ open, title, onClose, children }) {
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };

    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className='fixed inset-0 z-50'>
      {/* overlay */}
      <div
        className='absolute inset-0 bg-black/40'
        onClick={onClose}
        aria-hidden='true'
      />

      {/* modal */}
      <div className='relative h-full w-full flex items-center justify-center p-4'>
        <div className='w-full max-w-2xl rounded-2xl bg-white shadow-xl border border-gray-200 overflow-hidden'>
          <div className='flex items-center justify-between px-5 py-4 border-b border-gray-200'>
            <h2 className='text-lg font-semibold text-gray-900'>{title}</h2>
            <button
              onClick={onClose}
              className='p-2 rounded-lg hover:bg-gray-100 transition'
              aria-label='Close modal'
            >
              <X className='w-5 h-5' />
            </button>
          </div>

          <div className='p-5'>{children}</div>
        </div>
      </div>
    </div>
  );
}
