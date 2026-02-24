import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, UserPlus } from 'lucide-react';
import { useAuthStore } from '../stores/auth.store';

export default function RegisterPage() {
  const navigate = useNavigate();

  const register = useAuthStore((s) => s.register);
  const error = useAuthStore((s) => s.error);
  const isLoading = useAuthStore((s) => s.isLoading);
  const clearError = useAuthStore((s) => s.clearError);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const [localError, setLocalError] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLocalError(null);
    clearError();

    if (password !== confirm) {
      setLocalError('Passwords do not match.');
      return;
    }

    try {
      await register({ name, email, password });
      navigate('/');
    } catch {}
  };

  return (
    <div className='min-h-full flex items-center justify-center px-4 py-10'>
      <div className='w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8'>
        <div className='mb-6'>
          <h1 className='text-2xl font-bold text-gray-900'>Create account</h1>
          <p className='text-sm text-gray-600 mt-1'>
            Join DeepCheck in less than a minute.
          </p>
        </div>

        {(localError || error) && (
          <div className='mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700'>
            {localError || error}
          </div>
        )}

        <form onSubmit={onSubmit} className='space-y-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Name (optional)
            </label>
            <div className='relative'>
              <User className='w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2' />
              <input
                type='text'
                value={name}
                onChange={(e) => setName(e.target.value)}
                className='w-full rounded-xl border border-gray-300 bg-white pl-10 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                placeholder='Your name'
                autoComplete='name'
              />
            </div>
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Email
            </label>
            <div className='relative'>
              <Mail className='w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2' />
              <input
                type='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className='w-full rounded-xl border border-gray-300 bg-white pl-10 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                placeholder='you@example.com'
                autoComplete='email'
                required
              />
            </div>
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Password
            </label>
            <div className='relative'>
              <Lock className='w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2' />
              <input
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className='w-full rounded-xl border border-gray-300 bg-white pl-10 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                placeholder='At least 6 characters'
                autoComplete='new-password'
                required
                minLength={6}
              />
            </div>
          </div>

          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Confirm password
            </label>
            <div className='relative'>
              <Lock className='w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2' />
              <input
                type='password'
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className='w-full rounded-xl border border-gray-300 bg-white pl-10 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                placeholder='Repeat password'
                autoComplete='new-password'
                required
                minLength={6}
              />
            </div>
          </div>

          <button
            type='submit'
            disabled={isLoading}
            className='w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 text-white py-2.5 text-sm font-semibold hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed'
          >
            <UserPlus className='w-4 h-4' />
            {isLoading ? 'Creating...' : 'Register'}
          </button>
        </form>

        <p className='text-sm text-gray-600 mt-6'>
          Already have an account?{' '}
          <Link
            to='/login'
            className='text-blue-600 font-semibold hover:underline'
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
