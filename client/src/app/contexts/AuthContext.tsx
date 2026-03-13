import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { clearStoredToken, getStoredToken, storeToken } from "../services/api";
import { googleLoginRequest, loginRequest, signupRequest } from "../services/authService";
import type { User } from "../types/auth";
import { firebaseAuth, googleProvider } from "../config/firebase";
import { signInWithPopup } from "firebase/auth";
import { getMyProfile } from "../services/userService";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<boolean>;
  logout: () => void;
  updateCurrentUser: (nextUser: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USER_KEY = "truthchain_user";

function getStoredUser() {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = localStorage.getItem(USER_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

function setStoredUser(user: User | null) {
  if (typeof window === "undefined") {
    return;
  }

  if (!user) {
    localStorage.removeItem(USER_KEY);
    return;
  }

  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => getStoredUser());

  const login = async (email: string, password: string): Promise<boolean> => {
    const response = await loginRequest(email, password);
    storeToken(response.token);
    setStoredUser(response.user);
    setUser(response.user);
    return true;
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    const response = await signupRequest(name, email, password);
    storeToken(response.token);
    setStoredUser(response.user);
    setUser(response.user);
    return true;
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    const result = await signInWithPopup(firebaseAuth, googleProvider);
    const firebaseUser = result.user;

    if (!firebaseUser.email) {
      throw new Error("Google account email is required.");
    }

    const response = await googleLoginRequest(
      firebaseUser.displayName || "Google User",
      firebaseUser.email
    );
    storeToken(response.token);
    setStoredUser(response.user);
    setUser(response.user);
    return true;
  };

  const updateCurrentUser = (nextUser: User) => {
    setStoredUser(nextUser);
    setUser(nextUser);
  };

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      return;
    }

    getMyProfile()
      .then(({ user: backendUser }) => {
        setStoredUser(backendUser);
        setUser(backendUser);
      })
      .catch(() => {
        // Ignore for Google/local-only sessions.
      });
  }, []);

  const logout = () => {
    clearStoredToken();
    setStoredUser(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        loginWithGoogle,
        logout,
        updateCurrentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
