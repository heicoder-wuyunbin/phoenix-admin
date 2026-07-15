const TOKEN_KEY = 'phoenix_admin_token';
const USER_KEY = 'phoenix_admin_user';

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export function getUserInfo<T>(): T | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function setUserInfo<T>(info: T): void {
  localStorage.setItem(USER_KEY, JSON.stringify(info));
}

export function removeUserInfo(): void {
  localStorage.removeItem(USER_KEY);
}
