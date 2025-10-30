import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { signIn } from '@/services/user';

interface User {
  id: string;
  email: string;
  githubUsername: string;
  githubToken?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, githubUsername: string, githubToken: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (owner: string, password: string) => {
    // Real login using backend
    const data = await signIn({ owner, password });
    if (data && data.token) {
      localStorage.setItem('token', data.token);
    }
    if (data && data.user) {
      const mappedUser = {
        id: data.user.owner,
        email: data.user.owner,
        githubUsername: data.user.owner,
        githubToken: data.user.githubToken
      };
      setUser(mappedUser);
      localStorage.setItem('user', JSON.stringify(mappedUser));
    }
  };

  const signup = async (email: string, password: string, githubUsername: string, githubToken: string) => {
    // Mock signup - in real app, this would call your API
    const mockUser = {
      id: '1',
      email,
      githubUsername
    };
    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
    localStorage.setItem('githubToken', githubToken);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('githubToken');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};