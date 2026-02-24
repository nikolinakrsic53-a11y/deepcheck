import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { useAuthStore } from './stores/auth.store';

import Navbar from './components/Navbar';

import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import AdminPage from './pages/AdminPage';

import GuestOnly from './routes/GuestOnly';
import RequireAuth from './routes/RequireAuth';
import RequireAdmin from './routes/RequireAdmin';

function App() {
  const me = useAuthStore((s) => s.me);

  useEffect(() => {
    me();
  }, [me]);

  return (
    <BrowserRouter>
      <div className='min-h-screen flex flex-col bg-gray-50'>
        <Navbar />

        {/* Main content fills remaining space */}
        <main className='flex-1'>
          <Routes>
            {/* Public */}
            <Route path='/' element={<HomePage />} />

            {/* Guest-only */}
            <Route element={<GuestOnly />}>
              <Route path='/login' element={<LoginPage />} />
              <Route path='/register' element={<RegisterPage />} />
            </Route>

            {/* Auth-only */}
            <Route element={<RequireAuth />}>
              <Route path='/profile' element={<ProfilePage />} />
            </Route>

            {/* Admin-only */}
            <Route element={<RequireAdmin />}>
              <Route path='/admin' element={<AdminPage />} />
            </Route>

            {/* Fallback */}
            <Route path='*' element={<Navigate to='/' replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
