import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock checking session
  useEffect(() => {
    const savedUser = localStorage.getItem('Delyraa_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock login logic
    if (email.toLowerCase() === 'admin@delyraa.com' && password === 'admin123') {
      const adminUser = { 
        id: '1', 
        email, 
        role: 'admin', 
        name: 'Admin Delyraa',
        phone: '0812345678',
        address: 'Delyraa HQ',
        location: { lat: -6.200000, lng: 106.816666 }
      };
      setUser(adminUser);
      localStorage.setItem('Delyraa_user', JSON.stringify(adminUser));
      return { success: true };
    } else if (email.toLowerCase() === 'user@example.com' && password === 'user123') {
      const standardUser = { 
        id: '2', 
        email, 
        role: 'user', 
        name: 'Lovely User',
        phone: '+62 831 4105 7670',
        address: '123 Pastel Avenue, Beauty District, Kota Cirebon',
        location: { lat: -6.7320, lng: 108.5523 }
      };
      setUser(standardUser);
      localStorage.setItem('Delyraa_user', JSON.stringify(standardUser));
      return { success: true };
    } else {
      return { success: false, message: 'User tidak ditemukan. Silakan buat akun baru.' };
    }
  };

  const register = (userData) => {
    // Mock register logic
    const newUser = { ...userData, id: Date.now().toString(), role: 'user' };
    setUser(newUser);
    localStorage.setItem('Delyraa_user', JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('Delyraa_user');
  };

  const updateProfile = (newData) => {
    const updated = { ...user, ...newData };
    setUser(updated);
    localStorage.setItem('Delyraa_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
