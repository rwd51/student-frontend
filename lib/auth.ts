export interface User {
  id: number;
  name: string;
  email: string;
  country: string;
}

export interface AuthData {
  profileImage: string;
  token: string;
  user: User;
  userCountry: string;
}

export const AUTH_STORAGE_KEY = 'priyo-auth-data';

export const getAuthData = (): AuthData | null => {
  if (typeof window === 'undefined') return null;

  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Error reading auth data from localStorage:', error);
    return null;
  }
};

export const setAuthData = (data: AuthData): void => {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error writing auth data to localStorage:', error);
  }
};

export const clearAuthData = (): void => {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing auth data from localStorage:', error);
  }
};

export const isAuthenticated = (): boolean => {
  const authData = getAuthData();
  return !!authData?.token;
};

export const getAuthToken = (): string | null => {
  const authData = getAuthData();
  return authData?.token || null;
};

export const getUser = (): User | null => {
  const authData = getAuthData();
  return authData?.user || null;
};

export const handleLogout = (): void => {
  clearAuthData();
  window.location.href = `${process.env.NEXT_PUBLIC_REACT_APP_PRIYO_AUTH_BASE}/logout/?next=${process.env.NEXT_PUBLIC_REACT_APP_HOST_NAME}/`;
};
