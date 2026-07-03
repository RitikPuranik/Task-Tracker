import { createContext, useState, useEffect, useContext } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUserLoggedIn = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const res = await authApi.getMe();
          if (res.success) {
            setUser(res.data);
          }
        } catch (error) {
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };

    checkUserLoggedIn();
  }, []);

  const login = async (data) => {
    try {
      const res = await authApi.login(data);
      if (res.success) {
        localStorage.setItem('token', res.data.token);
        setUser(res.data);
      }
      return res;
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const register = async (data) => {
    try {
      const res = await authApi.register(data);
      if (res.success) {
        localStorage.setItem('token', res.data.token);
        setUser(res.data);
      }
      return res;
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
