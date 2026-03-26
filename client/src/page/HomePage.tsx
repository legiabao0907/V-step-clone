import { useAppDispatch } from '../store/hook';
import { setActiveModal } from '../store/slices/authSlice';

const HomePage = () => {
  const dispatch = useAppDispatch();

  return (
    <main className="px-6 py-16 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between min-h-[80vh]">
      <div className="w-full md:w-1/2 max-w-2xl z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold text-[#f87815] mb-4">
          Luyện Thi VSTEP
        </h1>
        <h2 className="text-3xl md:text-5xl font-bold text-[#1e3a8a] mb-6 leading-tight">
          Cùng Cô Thuỳ Dương <br/> Và Thầy Dương Nguyễn Anh
        </h2>
        <p className="text-gray-600 mb-8 text-lg leading-relaxed max-w-lg">
          Ôn thi Vstep - Ngoại ngữ 6 bậc dành cho thị trường Việt Nam từ thầy Dương Nguyễn Anh
          giúp các em tổng hợp kiến thức và bài học sát đề thi để dễ dàng đạt điểm cao.
        </p>
        <button
          onClick={() => dispatch(setActiveModal('login'))}
          className="px-8 py-3.5 text-[#f87815] border-2 border-[#f87815] rounded-full font-bold hover:bg-orange-50 transition-colors text-lg shadow-sm"
        >
          Luyện thi ngay →
        </button>
      </div>
   
    </main>
  );
}

export default HomePage;
