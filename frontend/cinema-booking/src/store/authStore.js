import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Tài khoản mock – thay bằng API call thật khi có backend
const MOCK_ACCOUNTS = [
  {
    id: 1,
    name: 'Nguyễn Văn An',
    email: 'admin@cinema.com',
    phone: '0912345678',
    password: 'admin123',
    role: 'admin',
    level: 'Gold',
    points: 1250,
    myVouchers: ['V001', 'V004', 'V005'],
  },
  {
    id: 2,
    name: 'Trần Thị Bình',
    email: 'user@cinema.com',
    phone: '0987654321',
    password: 'user123',
    role: 'user',
    level: 'Silver',
    points: 380,
    myVouchers: ['V001', 'V003'],
  },
];

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,       // { id, name, email, role, level, ... }
      isLoggedIn: false,

      // Đăng nhập: trả về { success, role } để component điều hướng
      login: (email, password) => {
        const account = MOCK_ACCOUNTS.find(
          a => a.email === email && a.password === password
        );
        if (!account) {
          return { success: false, message: 'Email hoặc mật khẩu không đúng' };
        }
        const { password: _pw, ...safeUser } = account; // không lưu password vào store
        set({ user: safeUser, isLoggedIn: true });
        return { success: true, role: safeUser.role };
      },

      // Đăng xuất
      logout: () => set({ user: null, isLoggedIn: false }),
    }),
    {
      name: 'cinema-auth', // key trong localStorage
    }
  )
);

export default useAuthStore;
