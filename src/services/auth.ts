import request from '@/utils/request';
import { useAuthStore } from '@/store/useAuthStore';
import type { AdminUser } from '@/types';

interface LoginParams {
  username: string;
  password: string;
}

interface LoginResult {
  token: string;
  userInfo: AdminUser;
}

/** 管理员登录 */
export async function login(params: LoginParams): Promise<LoginResult> {
  const res = await request.post<{ code: number; data: LoginResult }>('/admin/login', params);
  const { token, userInfo } = res.data.data;
  useAuthStore.getState().setAuth(token, userInfo);
  return res.data.data;
}

/** 获取当前登录用户信息 */
export async function getAdminInfo(): Promise<AdminUser> {
  const res = await request.get<{ code: number; data: AdminUser }>('/admin/info');
  return res.data.data;
}
