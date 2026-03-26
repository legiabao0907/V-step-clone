import React, { useState } from 'react';
import { User, Lock, Mail, Phone, X } from 'lucide-react';
import CustomInput from '../../components/ui/CustomInput';
import { registerApi } from '../../api/authService';

interface RegisterFormProps {
  onClose: () => void;
}

const RegisterForm = ({ onClose }: RegisterFormProps) => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    email: '',
    phoneNumber: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Tự động xóa lỗi khi người dùng bắt đầu gõ lại vào ô đó
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  // Hàm kiểm tra dữ liệu trước khi gửi
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    // 1. Kiểm tra rỗng cho tất cả các trường
    Object.keys(formData).forEach((key) => {
      const value = formData[key as keyof typeof formData];
      if (!value.trim()) {
        newErrors[key] = "Vui lòng nhập thông tin!";
        isValid = false;
      }
    });

    // 2. Kiểm tra định dạng số điện thoại (Chỉ cho phép nhập số)
    if (formData.phoneNumber && !/^\d+$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Số điện thoại không tồn tại!";
      isValid = false;
    }

    // 3. Kiểm tra mật khẩu khớp nhau
    if (formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Mật khẩu xác nhận không khớp!";
      isValid = false;
    }

    setErrors(newErrors); // Cập nhật state lỗi lên giao diện
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Nếu kiểm tra lỗi thất bại thì dừng lại luôn, không gọi API
    if (!validateForm()) return;

    try {
      await registerApi(formData);
      alert("Đăng ký thành công!");
      onClose();
    } catch (error: any) {
      const errorMessage = error?.message || "Đã có lỗi xảy ra từ máy chủ!";
      alert("Lỗi đăng ký: " + errorMessage);
    }
  };

  return (
    <div className="relative bg-white rounded-2xl shadow-xl p-8 w-full max-w-3xl overflow-y-auto max-h-[90vh]">
      <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800"><X /></button>
      <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">Đăng ký</h2>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1">
          <div>
            <h3 className="font-bold mb-4 text-gray-800">1. Thông tin tài khoản</h3>
            <CustomInput icon={User} name="username" value={formData.username} onChange={handleChange} placeholder="Tài khoản đăng nhập*" error={errors.username} />
            <CustomInput icon={Lock} name="password" value={formData.password} onChange={handleChange} placeholder="Mật khẩu*" type="password" error={errors.password} />
            <CustomInput icon={Lock} name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Xác nhận mật khẩu*" type="password" error={errors.confirmPassword} />
          </div>
          <div>
            <h3 className="font-bold mb-4 text-gray-800">2. Thông tin cá nhân</h3>
            <CustomInput icon={User} name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Họ và tên*" error={errors.fullName} />
            <CustomInput icon={Mail} name="email" value={formData.email} onChange={handleChange} placeholder="Email*" type="email" error={errors.email} />
            <CustomInput icon={Phone} name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Số điện thoại*" type="tel" error={errors.phoneNumber} />
          </div>
        </div>

        {/* Nút Đăng ký màu Cam */}
        <div className="flex justify-center mt-6">
          <button type="submit" className="w-full max-w-md bg-[#f87815] hover:bg-[#e0690c] font-bold py-3 rounded-xl transition-colors">
            Đăng ký
          </button>
        </div>

        {/* Đường kẻ HOẶC */}
        <div className="flex items-center justify-center my-6 max-w-md mx-auto">
          <div className="flex-1 border-t border-gray-200"></div>
          <span className="px-4 text-gray-500 text-sm">HOẶC</span>
          <div className="flex-1 border-t border-gray-200"></div>
        </div>

        {/* Nút Đăng nhập Google */}
        <div className="flex justify-center">
          <button type="button" className="w-full max-w-md flex items-center justify-center bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold py-3 rounded-xl shadow-sm transition-all">
            {/* SVG icon Google */}
            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Đăng nhập với Google
          </button>
        </div>

        {/* Chuyển hướng Đăng nhập */}
        <p className="text-center mt-6 text-gray-600 text-sm">
          Đã có tài khoản? <span className="text-blue-600 cursor-pointer hover:underline">Đăng nhập ngay</span>
        </p>

      </form>
    </div>
  );
};

export default RegisterForm;