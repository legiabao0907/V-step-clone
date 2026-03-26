import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../store/hook';


const ProtectedRoute = () => {
  const { isLoggedIn, status } = useAppSelector((state) => state.auth);

  const token = localStorage.getItem('accessToken');
  if (status === 'loading' || (status === 'idle' && token)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="text-gray-500 text-lg">Đang kiểm tra phiên đăng nhập...</span>
      </div>
    );
  }

  return isLoggedIn ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
