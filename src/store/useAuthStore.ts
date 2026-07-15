import { create } from 'zustand';
import { getToken, setToken, removeToken, getUserInfo, setUserInfo, removeUserInfo } from '@/utils/auth';
import type { AdminUser } from '@/types';

interface AuthState {
  token: string | null;
  userInfo: AdminUser | null;
  setAuth: (token: string, userInfo: AdminUser) => void;
  clearAuth: () => void;
  initAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: getToken(),
  userInfo: getUserInfo<AdminUser>(),

  setAuth: (token, userInfo) => {
    setToken(token);
    setUserInfo(userInfo);
    set({ token, userInfo });
  },

  clearAuth: () => {
    removeToken();
    removeUserInfo();
    set({ token: null, userInfo: null });
  },

  initAuth: () => {
    set({ token: getToken(), userInfo: getUserInfo<AdminUser>() });
  },
}));
