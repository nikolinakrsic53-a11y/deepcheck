import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  LogIn,
  UserPlus,
  User,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

import { useAuthStore } from '../stores/auth.store';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const linkClasses =
    'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition hover:bg-gray-100';

  const activeClasses = 'bg-gray-100';

  return (
    <nav className='bg-white border-b border-gray-200 shadow-sm'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between h-16 items-center'>
          {/* Logo */}
          <Link to='/' className='flex items-center gap-2'>
            <ShieldCheck className='w-6 h-6 text-blue-600' />
            <span className='text-lg font-bold text-gray-800'>DeepCheck</span>
          </Link>

          {/* Desktop Menu */}
          <div className='hidden md:flex items-center gap-2'>
            {/* Always visible */}
            <NavLink
              to='/'
              className={({ isActive }) =>
                `${linkClasses} ${isActive ? activeClasses : ''}`
              }
            >
              Home
            </NavLink>

            {/* Guest links */}
            {!user && (
              <>
                <NavLink
                  to='/login'
                  className={({ isActive }) =>
                    `${linkClasses} ${isActive ? activeClasses : ''}`
                  }
                >
                  <LogIn className='w-4 h-4' />
                  Login
                </NavLink>

                <NavLink
                  to='/register'
                  className={({ isActive }) =>
                    `${linkClasses} ${isActive ? activeClasses : ''}`
                  }
                >
                  <UserPlus className='w-4 h-4' />
                  Register
                </NavLink>
              </>
            )}

            {/* Authenticated */}
            {user && (
              <>
                {user.role === 'ADMIN' ? (
                  <NavLink
                    to='/admin'
                    className={({ isActive }) =>
                      `${linkClasses} ${isActive ? activeClasses : ''}`
                    }
                  >
                    <LayoutDashboard className='w-4 h-4' />
                    Admin
                  </NavLink>
                ) : (
                  <NavLink
                    to='/profile'
                    className={({ isActive }) =>
                      `${linkClasses} ${isActive ? activeClasses : ''}`
                    }
                  >
                    <User className='w-4 h-4' />
                    Profile
                  </NavLink>
                )}

                <button
                  onClick={handleLogout}
                  className='flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition'
                >
                  <LogOut className='w-4 h-4' />
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className='md:hidden p-2 rounded-lg hover:bg-gray-100'
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className='md:hidden border-t border-gray-200 px-4 pb-4 space-y-2'>
          <NavLink
            to='/'
            onClick={() => setIsOpen(false)}
            className={linkClasses}
          >
            Home
          </NavLink>

          {!user && (
            <>
              <NavLink
                to='/login'
                onClick={() => setIsOpen(false)}
                className={linkClasses}
              >
                <LogIn className='w-4 h-4' />
                Login
              </NavLink>

              <NavLink
                to='/register'
                onClick={() => setIsOpen(false)}
                className={linkClasses}
              >
                <UserPlus className='w-4 h-4' />
                Register
              </NavLink>
            </>
          )}

          {user && (
            <>
              {user.role === 'ADMIN' ? (
                <NavLink
                  to='/admin'
                  onClick={() => setIsOpen(false)}
                  className={linkClasses}
                >
                  <LayoutDashboard className='w-4 h-4' />
                  Admin
                </NavLink>
              ) : (
                <NavLink
                  to='/profile'
                  onClick={() => setIsOpen(false)}
                  className={linkClasses}
                >
                  <User className='w-4 h-4' />
                  Profile
                </NavLink>
              )}

              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
                className='flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition w-full'
              >
                <LogOut className='w-4 h-4' />
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
