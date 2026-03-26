import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from './store/hook';
import { fetchCurrentUser, logout, setActiveModal } from './store/slices/authSlice';
import Header from './components/layout/Header';
import AppRoutes from './routes';
import LoginForm from './feature/auth/LoginForm';
import RegisterForm from './feature/auth/RegisterForm';


const AppContent = () => {
  const dispatch = useAppDispatch();
  const { activeModal } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  // Khi user quay lại tab -> kiểm tra lại cookie còn hợp lệ không
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        dispatch(fetchCurrentUser());
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [dispatch]);

  // Lắng nghe event từ axios interceptor khi bị 401 (cookie bị xoá/hết hạn)
  useEffect(() => {
    const handleAutoLogout = () => {
      dispatch(logout());
    };
    window.addEventListener('auth:logout', handleAutoLogout);
    return () => window.removeEventListener('auth:logout', handleAutoLogout);
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-orange-50/30 font-sans">
      <Header />
      

      <AppRoutes />

      {activeModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          {activeModal === 'login' && (
            <LoginForm
              onClose={() => dispatch(setActiveModal(null))}
            />
          )}
          {activeModal === 'register' && (
            <RegisterForm
              onClose={() => dispatch(setActiveModal(null))}
            />
          )}
        </div>
      )}
    </div>
  );
};

const App = () => (
  <BrowserRouter>
    <AppContent />
  </BrowserRouter>
);

export default App;