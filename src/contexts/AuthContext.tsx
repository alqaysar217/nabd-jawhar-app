"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

interface User {
    name: string;
    email: string;
    phone: string;
    role: "user" | "nurse";
}

interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  login: (role: "user" | "nurse") => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUserData: { [key in "user" | "nurse"]: User } = {
    user: {
        name: "خولة بارجاش",
        email: "khawla@gmail.com",
        phone: "+967 775258830",
        role: "user",
    },
    nurse: {
        name: "ماريا باجبير",
        email: "maria@gmail.com",
        phone: "+967 771234568",
        role: "nurse",
    }
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
        const storedLoginStatus = localStorage.getItem('isLoggedIn');
        const storedUserRole = localStorage.getItem('userRole') as "user" | "nurse" | null;
        
        if (storedLoginStatus === 'true' && storedUserRole) {
            setIsLoggedIn(true);
            setUser(mockUserData[storedUserRole]);
        } else {
            setIsLoggedIn(false);
            setUser(null);
        }
    } catch (error) {
        console.warn("localStorage is not available, defaulting to logged out state.");
        setIsLoggedIn(false);
        setUser(null);
    }
  }, [pathname]);

  const login = (role: "user" | "nurse") => {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userRole', role);
    setIsLoggedIn(true);
    setUser(mockUserData[role]);
    if (role === 'nurse') {
        router.push('/nurse');
    } else {
        router.push('/');
    }
  };

  const logout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    setIsLoggedIn(false);
    setUser(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
