import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hook';
import { fetchProfile, updateProfile } from '../../../store/slices/profileSlice';
import { UserProfile } from '../../../types/profile';
import { 
  User, Mail, Phone, Edit3, X, Activity, 
  Clock, FileText, Home, MessageSquare, Save 
} from 'lucide-react'; 


function getInitials(name: string = '') {
  return name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);
}


function EditProfileModal({ user, onClose, onSave, saving }: any) {
  const [form, setForm] = useState({
    fullName: user.fullName || '',
    email: user.email || '',
    phoneNumber: user.phoneNumber || '',
  });

  return (
    <div className="fixed inset-0 bg-black/45 backdrop-blur-[2px] flex items-center justify-center z-[1000] p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-auto animate-in fade-in zoom-in duration-200" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">Thông tin cá nhân</h2>
          <button className="p-1 hover:bg-gray-100 rounded-md transition-colors" onClick={onClose}>
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Avatar Area */}
        <div className="flex flex-col items-center gap-3 pt-5">
          <div className="w-[90px] h-[90px] rounded-full bg-gradient-to-br from-gray-500 to-gray-400 flex items-center justify-center shadow-lg shadow-gray-400/35">
            <span className="text-3xl font-bold text-white">{getInitials(user.fullName)}</span>
          </div>
          <button className="flex items-center px-4 py-1.5 rounded-full bg-gradient-to-br from-lime-500 to-lime-600 text-white text-xs font-semibold shadow-md shadow-lime-600/35 hover:opacity-90 transition-opacity">
            <span className="mr-1.5">✎</span> Chỉnh sửa hình ảnh
          </button>
        </div>

        {/* Form */}
        <form className="p-6" onSubmit={(e) => { e.preventDefault(); onSave(form); }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700">Tên đăng nhập</label>
              <div className="relative flex items-center">
                <User size={16} className="absolute left-3 text-gray-400" />
                <input className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg bg-gray-50 text-gray-400 outline-none cursor-not-allowed" value={user.username} disabled />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700">Email <span className="text-red-500">*</span></label>
              <div className="relative flex items-center">
                <Mail size={16} className="absolute left-3 text-gray-400" />
                <input className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-400 transition-colors" type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} required />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700">Tên hiển thị <span className="text-red-500">*</span></label>
              <div className="relative flex items-center">
                <User size={16} className="absolute left-3 text-gray-400" />
                <input className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-400 transition-colors" value={form.fullName} onChange={(e) => setForm({...form, fullName: e.target.value})} required />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold text-gray-700">Số điện thoại <span className="text-red-500">*</span></label>
              <div className="relative flex items-center">
                <Phone size={16} className="absolute left-3 text-gray-400" />
                <input className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-blue-400 transition-colors" type="tel" value={form.phoneNumber} onChange={(e) => setForm({...form, phoneNumber: e.target.value})} />
              </div>
            </div>
          </div>

          <a href="#" className="inline-block mt-3 text-sm text-blue-500 font-medium hover:underline">Sửa mật khẩu</a>

          <div className="mt-5 flex justify-end">
            <button className={`flex items-center px-7 py-2.5 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white font-bold shadow-lg shadow-orange-500/35 hover:scale-[1.02] active:scale-95 transition-all ${saving && 'opacity-70'}`} disabled={saving}>
              <Save size={18} className="mr-2" />
              {saving ? 'Đang lưu...' : 'Cập nhật'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function Profile() {
  const dispatch = useAppDispatch();
  const { data: user, status } = useAppSelector((state) => state.profile);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => { dispatch(fetchProfile()); }, [dispatch]);

  const handleSave = async (data: Partial<UserProfile>) => {
    setSaving(true);
    try {
      await dispatch(updateProfile(data)).unwrap();
      setSuccessMsg('Cập nhật thành công!');
      setShowModal(false);
      setTimeout(() => setSuccessMsg(''), 3000);
    } finally { setSaving(false); }
  };

  if (status === 'loading' && !user) return (
    <div className="flex flex-col items-center justify-center min-h-[200px]">
      <div className="w-10 h-10 border-4 border-gray-100 border-top-4 border-t-blue-500 rounded-full animate-spin" />
      <p className="text-gray-500 mt-3">Đang tải thông tin...</p>
    </div>
  );

  if (!user) return null;

  return (
    <div className="flex flex-col md:flex-row gap-6 items-start font-sans relative min-h-[70vh]">
      {/* Toast */}
      {successMsg && (
        <div className="fixed top-5 right-5 bg-green-500 text-white px-5 py-3 rounded-xl font-semibold shadow-lg shadow-green-500/40 z-[2000] animate-bounce">
          ✓ {successMsg}
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-full md:w-[220px] bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col gap-4">
        <div className="flex flex-col items-center gap-2">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-600 to-gray-400 flex items-center justify-center shadow-md">
            <span className="text-3xl font-bold text-white tracking-widest">{getInitials(user.fullName)}</span>
          </div>
          <h3 className="text-sm font-bold text-gray-800 text-center uppercase tracking-tight">{user.fullName}</h3>
          <p className="text-xs text-blue-500 text-center">{user.email}</p>
        </div>

        <div className="flex flex-col gap-2 mt-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors" onClick={() => setShowModal(true)}>
            <Edit3 size={16} /> Sửa Thông Tin
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            <MessageSquare size={16} /> Phản Hồi
          </button>
        </div>

        <nav className="border-t border-gray-100 pt-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-50 text-red-600 font-bold text-sm cursor-pointer">
            <Home size={16} /> Tổng quan
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col gap-5 w-full">
        {/* Sections Wrapper */}
        {[
          { title: 'Hoạt động gần đây', icon: <Activity size={18} />, content: <p className="text-gray-400 text-sm">Chưa có hoạt động</p> },
          { title: 'Thời lượng online', icon: <Clock size={18} />, chart: true },
          { title: 'Bài kiểm tra gần đây', icon: <FileText size={18} />, content: <p className="text-gray-400 text-sm">Chưa có bài kiểm tra nào</p> },
        ].map((sec, idx) => (
          <section key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <h2 className="flex items-center gap-2 px-5 py-3.5 text-sm font-bold text-gray-800 border-b border-gray-100 bg-gray-50/50">
              {sec.icon} {sec.title}
            </h2>
            <div className="p-5">
              {sec.content}
              {sec.chart && (
                <div className="flex gap-3 items-end h-[100px] border-b-2 border-gray-100">
                  {['T2','T3','T4','T5','T6','T7','CN'].map((day, i) => (
                    <div key={day} className="flex-1 flex flex-col items-center gap-1 h-full justify-end group">
                      <div 
                        className="w-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-md min-h-[4px] transition-all duration-300 group-hover:from-blue-600" 
                        style={{ height: `${[20,45,30,60,15,80,35][i]}%` }} 
                      />
                      <span className="text-[10px] text-gray-400 font-bold uppercase">{day}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        ))}

        {/* Account Info */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <h2 className="flex items-center gap-2 px-5 py-3.5 text-sm font-bold text-gray-800 border-b border-gray-100 bg-gray-50/50">
            <User size={18} /> Thông tin tài khoản
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <InfoBox label="Tên đăng nhập" value={user.username} icon={<User size={18} />} />
            <InfoBox label="Họ và tên" value={user.fullName} icon={<User size={18} />} />
            <InfoBox label="Email" value={user.email} icon={<Mail size={18} />} />
            <InfoBox label="Số điện thoại" value={user.phoneNumber || 'Chưa cập nhật'} icon={<Phone size={18} />} />
          </div>
        </section>
      </main>

      {/* Modal */}
      {showModal && <EditProfileModal user={user} onClose={() => setShowModal(false)} onSave={handleSave} saving={saving} />}
    </div>
  );
}

function InfoBox({ label, value, icon }: any) {
  return (
    <div className="flex items-center gap-3 p-4 border-b border-r border-gray-50 hover:bg-gray-50/50 transition-colors">
      <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
        {icon}
      </div>
      <div>
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{label}</p>
        <p className="text-sm text-gray-700 font-semibold">{value}</p>
      </div>
    </div>
  );
}