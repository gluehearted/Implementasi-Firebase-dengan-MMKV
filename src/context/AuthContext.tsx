// src/context/AuthContext.tsx
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User,
} from "firebase/auth";
import React, { createContext, useContext, useEffect, useState } from "react";
import { storage, STORAGE_KEYS } from "../createMMKV";
import { auth } from "../firebaseConfig";

type StoredUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
};

type AuthContextType = {
  user: User | null;
  storedUser: StoredUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [storedUser, setStoredUser] = useState<StoredUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isManualLogout, setIsManualLogout] = useState(false);

  // TODO: cek data user yang udah login sebelumnya dari MMKV
  useEffect(() => {
    try {
      const userDataString = storage.getString(STORAGE_KEYS.USER);
      if (userDataString) {
        const userData: StoredUser = JSON.parse(userDataString);
        setStoredUser(userData);
        console.log("User data dari MMKV:", userData.email);
      }
    } catch (e) {
      console.log("gagal load data user", e);
    }
  }, []);

  // listener perubahan auth dari firebase
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);

      if (firebaseUser) {
        // kalau user login, simpan ke MMKV
        const userData: StoredUser = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
        };
        storage.set(STORAGE_KEYS.USER, JSON.stringify(userData));
        setStoredUser(userData);
      } else {
        // kalau logout manual, hapus dari MMKV
        if (isManualLogout) {
          (storage as any).remove(STORAGE_KEYS.USER);
          setStoredUser(null);
          setIsManualLogout(false);
        }
      }
    });

    return () => unsubscribe();
  }, [isManualLogout]);

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    setIsManualLogout(true);
    await signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        storedUser,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};