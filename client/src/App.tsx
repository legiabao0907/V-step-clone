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

  // Lắng nghe event từ axios interceptor khi bị 401
  useEffect(() => {
    // Session hết hạn / không hợp lệ
    const handleAutoLogout = () => {
      dispatch(logout());
    };

    // Bị kick do đăng nhập từ thiết bị khác
    const handleKicked = () => {
      dispatch(logout());
      // Hiển thị thông báo rõ ràng cho user
      alert('Tài khoản của bạn đã đăng nhập từ thiết bị khác. Phiên đăng nhập hiện tại đã bị kết thúc.');
    };

    window.addEventListener('auth:logout', handleAutoLogout);
    window.addEventListener('auth:kicked', handleKicked);
    return () => {
      window.removeEventListener('auth:logout', handleAutoLogout);
      window.removeEventListener('auth:kicked', handleKicked);
    };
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