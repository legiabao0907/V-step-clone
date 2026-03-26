import React, { useState } from 'react';
import { User, Lock, X } from 'lucide-react';
import CustomInput from '../../components/ui/CustomInput';
import { loginApi } from '../../api/authService';
import { useAppDispatch } from '../../store/hook';
import { loginSuccess } from '../../store/slices/authSlice';

interface LoginFormProps {
  onClose: () => void;
  onLoginSuccess?: () => void; 
}

const LoginForm = ({ onClose, onLoginSuccess }: LoginFormProps) => {
  const dispatch = useAppDispatch();
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await loginApi(formData);

      // Server đã set httpOnly cookie, chỉ cần lưu user info vào Redux
      dispatch(loginSuccess({
        user: res.data?.user ?? res.data,
      }));

      alert('Thành công: ' + res.message);
      onLoginSuccess?.();

    } catch (error: any) {
      alert('Lỗi đăng nhập: ' + (error.message || 'Tài khoản hoặc mật khẩu không đúng'));
    }
  };

  return (
    <div className="relative bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
      <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
        <X className="w-6 h-6" />
      </button>

      <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">Đăng nhập</h2>

      <form onSubmit={handleSubmit}>
        <CustomInput icon={User} name="username" value={formData.username} onChange={handleChange} placeholder="Tài khoản đăng nhập" />
        <CustomInput icon={Lock} name="password" value={formData.password} onChange={handleChange} placeholder="Mật khẩu" type="password" />

        <div className="mb-8 mt-2">
          <a href="#" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            Quên mật khẩu
          </a>
        </div>

        <button
          type="submit"
          className="w-full bg-[#f87815] hover:bg-[#e0690c] font-bold py-3 rounded-xl transition-colors text-lg"
        >
          Đăng nhập
        </button>
      </form>
    </div>
  );
};

export default LoginForm;