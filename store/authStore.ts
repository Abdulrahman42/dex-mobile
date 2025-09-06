import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type User = {
  id: string;
  email: string;
  name: string;
  isDriver: boolean;
};

type AuthState = {
  user: User | null;
  token: string | null;
  loading: boolean;
  isLogin: boolean;
  contactId: number | null;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  setIsLogin: (isLogin: boolean) => void;
  setContactId: (contactId: number) => void;
  reset: () => void;
  hydrated: boolean;
  setHydrated: (value: boolean) => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      contactId: null,
      loading: false,
      isLogin: false,
      hydrated: false,
      setUser: (user) => set({ user }),
      setContactId: (contactId) => set({ contactId }),
      setToken: (token) => set({ token }),
      setLoading: (loading) => set({ loading }),
      setIsLogin: (isLogin) => set({ isLogin }),
      setHydrated: (hydrated) => set({ hydrated }),
      reset: () => set({ user: null, token: null, isLogin: false }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        isLogin: state.isLogin,
        contactId: state.contactId,
      }),
      onRehydrateStorage: () => (state) => {
        setTimeout(() => {
          state?.setLoading?.(false);
          state?.setHydrated?.(true);
        }, 0);
      },
    }
  )
);
