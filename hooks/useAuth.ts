import api from "@/services/api";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "expo-router";

export function useAuth() {
  const router = useRouter();

  const {
    user,
    token,
    loading,
    setUser,
    setToken,
    setLoading,
    setContactId,
    reset,
    setIsLogin,
    contactId
  } = useAuthStore();

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      const res = await api.post("/auth/signin", { email, password });
      if (res.data.user.isDriver === false) {
        throw new Error("Bukan akun driver");
      } else {
        setToken(res.data.token);
        setUser(res.data.user);
        setIsLogin(true);
        setContactId(res.data.contactId == null ? 129 : res.data.contactId);
        router.replace("/(tabs)");
        return res.data;
      }
    } catch (err: any) {
      throw new Error(err.response?.data?.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    reset();
    setTimeout(() => {
      router.replace("/");
    }, 200);
  };

  return { user, token, loading, login, logout, contactId };
}
