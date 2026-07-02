import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

const USERS_KEY = 'carimakan_registered_users';
const SESSION_KEY = 'carimakan_logged_in_user';

// Akun admin bawaan — selalu tersedia tanpa perlu mendaftar
const DEFAULT_ADMIN = {
  fullName: 'Admin CariMakan',
  username: 'admin',
  email: 'admin@carimakan.com',
  phoneNumber: '-',
  password: 'admin123',
  avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=150&h=150&q=80',
  role: 'admin',
};

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem(USERS_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      // Pastikan akun admin selalu ada di dalam daftar user
      const hasAdmin = parsed.some((u) => u.username === 'admin');
      return hasAdmin ? parsed : [...parsed, DEFAULT_ADMIN];
    } catch {
      return [DEFAULT_ADMIN];
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const localSession = localStorage.getItem(SESSION_KEY);
      const sessionSession = sessionStorage.getItem(SESSION_KEY);
      if (localSession) return JSON.parse(localSession);
      if (sessionSession) return JSON.parse(sessionSession);
      return null;
    } catch {
      return null;
    }
  });

  // Sync users list to localStorage
  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  const register = (fullName, username, email, phoneNumber, password) => {
    const formattedUsername = username.trim().toLowerCase();
    const formattedEmail = email.trim().toLowerCase();

    // Check if user already exists
    const exists = users.some(
      (u) => u.username === formattedUsername || u.email === formattedEmail
    );

    if (exists) {
      return { success: false, message: 'Username atau Email sudah terdaftar.' };
    }

    // Set a default premium avatar photo from Unsplash
    // Choose one of 4 gorgeous photos based on username length to distribute randomly
    const avatars = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
      'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=150&h=150&q=80'
    ];
    const avatar = avatars[fullName.length % avatars.length];

    const newUser = {
      fullName,
      username: formattedUsername,
      email: formattedEmail,
      phoneNumber,
      password, // In a real app, hash this
      avatar,
      role: 'user',
    };

    setUsers((prev) => [...prev, newUser]);
    return { success: true };
  };

  const login = (emailOrUsername, password, rememberMe) => {
    const target = emailOrUsername.trim().toLowerCase();
    const found = users.find(
      (u) => (u.username === target || u.email === target) && u.password === password
    );

    if (!found) {
      return { success: false, message: 'Email/Username atau Password salah.' };
    }

    setUser(found);

    if (rememberMe) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(found));
      sessionStorage.removeItem(SESSION_KEY);
    } else {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(found));
      localStorage.removeItem(SESSION_KEY);
    }

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, users, register, login, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider');
  }
  return context;
};

export default AuthContext;