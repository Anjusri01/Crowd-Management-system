import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, logoutUser, getAuthToken } from '../api/authApi';

const AuthContext = createContext({
  user: null,
  token: null,
  loading: false,
  login: async () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => getAuthToken());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedToken = getAuthToken();
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedToken !== 'undefined' && storedToken !== 'null') {
      setToken(storedToken);
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          setUser({ email: storedUser });
        }
      }
    }
  }, []);

  const login = async (email, password) => {
    const data = await loginUser(email, password);
    const receivedToken =
      data?.token ||
      data?.accessToken ||
      data?.access_token ||
      data?.data?.token ||
      getAuthToken();

    if (!receivedToken) {
      throw new Error('Authentication token not found in server response.');
    }

    const userData = data?.user || data?.data?.user || { email };

    localStorage.setItem('accessToken', receivedToken);
    localStorage.setItem('token', receivedToken);
    localStorage.setItem('user', JSON.stringify(userData));

    setToken(receivedToken);
    setUser(userData);

    return data;
  };

  const logout = () => {
    logoutUser();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
