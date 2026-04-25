import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const getAdminList = () => {
    const list = localStorage.getItem('marketplace_admins');
    return list ? JSON.parse(list) : ['admin@astu.edu'];
  };

  const [adminEmails, setAdminEmails] = useState(getAdminList());

  useEffect(() => {
    // Mock check for existing session
    const storedUser = localStorage.getItem('marketplace_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const addAdmin = (email) => {
    const updated = [...getAdminList(), email];
    setAdminEmails(updated);
    localStorage.setItem('marketplace_admins', JSON.stringify(updated));
  };

  const login = async (email, password) => {
    // Mock API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password.length >= 6) {
          const mockUser = {
            id: 'u123',
            name: email.split('@')[0],
            email,
            role: getAdminList().includes(email) ? 'Admin' : 'Student',
            universityName: 'ASTU',
            verificationStatus: 'verified'
          };
          setUser(mockUser);
          localStorage.setItem('marketplace_user', JSON.stringify(mockUser));
          resolve(mockUser);
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 800);
    });
  };

  const signup = async (userData) => {
    // Mock API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockUser = {
          id: 'u' + Math.floor(Math.random() * 10000),
          name: userData.name,
          email: userData.email,
          role: getAdminList().includes(userData.email) ? 'Admin' : 'Student',
          universityName: userData.universityName,
          phone: userData.phone,
          telegramUsername: userData.telegramUsername,
          verificationStatus: 'verified' // Auto verifying for mock
        };
        setUser(mockUser);
        localStorage.setItem('marketplace_user', JSON.stringify(mockUser));
        resolve(mockUser);
      }, 800);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('marketplace_user');
  };

  const value = {
    user,
    login,
    signup,
    logout,
    loading,
    addAdmin
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
