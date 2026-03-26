import { useAppDispatch, useAppSelector } from '../../store/hook';
import { logoutUserThunk, setActiveModal } from '../../store/slices/authSlice';
import { Link } from 'react-router-dom';
const Header = () => {
  const dispatch = useAppDispatch();
  const { isLoggedIn, userInfo } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logoutUserThunk());
  };

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white shadow-sm md:px-12">
      <div className="flex items-center cursor-pointer">
        <span className="text-3xl font-extrabold text-blue-700 italic tracking-tighter">VSTEP</span>
      </div>

      <nav className="hidden md:flex space-x-8 text-sm font-bold text-gray-700">
        <a href="/" className="text-orange-500 hover:text-orange-600 transition-colors">TRANG CHỦ</a>
        <a href="#" className="hover:text-blue-600 transition-colors">THI THỬ</a>
        <a href="#" className="hover:text-blue-600 transition-colors">KHOÁ HỌC</a>
        <a href="#" className="hover:text-blue-600 transition-colors">KÍCH HOẠT</a>
        <a href="#" className="hover:text-blue-600 transition-colors">TIN TỨC</a>
      </nav>

      {isLoggedIn ? (
        <div className="flex items-center space-x-4 text-sm font-bold">
          <Link to="/profile" className="text-gray-700 text-base hover:text-orange-600 transition-colors">
           <button className='px-4 py-2 bg-blue-700 text-black rounded-md hover:bg-blue-600'> Quản lý tài khoản </button> , <span className="text-orange-500 font-bold">{userInfo?.fullName || 'Bạn'}</span>!
          </Link>
          <button
            onClick={handleLogout}
            className="px-5 py-2.5 text-red-500 border-2 border-red-500 rounded-full hover:bg-red-50 transition-colors"
          >
            Đăng xuất
          </button>
        </div>
      ) : (
        <div className="flex items-center space-x-3 text-sm font-bold">
          <button
            onClick={() => dispatch(setActiveModal('register'))}
            className="px-6 py-2.5 text-blue-700 bg-white border-2 border-blue-700 rounded-full hover:bg-blue-50 transition-colors"
          >
            Đăng ký
          </button>
          <button
            onClick={() => dispatch(setActiveModal('login'))}
            className="px-6 py-2.5 bg-[#f87815] rounded-full hover:bg-[#e0690c] shadow-md transition-colors border-2 border-[#f87815]"
          >
            Đăng nhập
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
