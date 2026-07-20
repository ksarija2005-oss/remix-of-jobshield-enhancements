import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type JobShieldUser = {
  id: string;
  name: string;
  email: string;
  role: string; // preferred job role
  skills: string[];
  onboarded: boolean;
};

type AuthContextValue = {
  user: JobShieldUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<JobShieldUser>) => void;
};

const STORAGE_KEY = "jobshield.user";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<JobShieldUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {}
    setLoading(false);
  }, []);

  function persist(next: JobShieldUser | null) {
    setUser(next);
    if (typeof window !== "undefined") {
      if (next) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      else localStorage.removeItem(STORAGE_KEY);
    }
  }

  async function login(email: string, _password: string) {
    // Demo-only: any credentials work.
    const existing: JobShieldUser = {
      id: crypto.randomUUID(),
      name: email.split("@")[0].replace(/\W/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      role: "",
      skills: [],
      onboarded: false,
    };
    persist(existing);
  }

  async function signup(name: string, email: string, _password: string) {
    persist({
      id: crypto.randomUUID(),
      name,
      email,
      role: "",
      skills: [],
      onboarded: false,
    });
  }

  function logout() {
    persist(null);
  }

  function updateProfile(updates: Partial<JobShieldUser>) {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...updates };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, loading, login, signup, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
