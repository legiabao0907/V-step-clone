import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import HomePage from '../page/HomePage';
import LoginPage from '../page/Loginpage';
import ProfilePage from '../page/ProfilePage';


const AppRoutes = () => {
  return (
    <Routes>
      {/* ── Public Routes ─────────────────────────── */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* ── Protected Routes ──────────────────────── */}
      <Route element={<ProtectedRoute />}>
        <Route path="/profile" element={<ProfilePage />} />
        {/* Thêm các route cần đăng nhập ở đây */}
      </Route>

      {/* ── 404 Fallback ──────────────────────────── */}
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
};

export default AppRoutes;
