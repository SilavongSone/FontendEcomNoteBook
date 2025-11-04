import { create } from "zustand";
import axios from "axios";
import { User } from "@/types/users";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

interface AuthStore {
  token: string | null;
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  fetchUser: () => Promise<void>;
  setToken: (token: string | null) => void;
  setUser: (user: User | null) => void; // ✅ add setUser
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  token: typeof window !== "undefined" ? localStorage.getItem("token") : null,
  // ✅ โหลด user จาก localStorage ด้วย
  user: typeof window !== "undefined" && localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user")!)
    : null,
  loading: false,
  error: null,

  setToken: (token) => {
    set({ token });
    if (typeof window !== "undefined") {
      if (token) {
        localStorage.setItem("token", token);
      } else {
        localStorage.removeItem("token");
      }
    }
  },

  setUser: (user) => {
    set({ user });
    if (typeof window !== "undefined" && user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  },

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const res = await axios.post(`${API_BASE}/auth/login`, { email, password });
      const token = res.data.token;
      get().setToken(token);
      await get().fetchUser();
    } catch (err: any) {
      set({ error: err.response?.data?.message || err.message });
    } finally {
      set({ loading: false });
    }
  },

  logout: () => {
    get().setToken(null);
    get().setUser(null);
  },

  fetchUser: async () => {
    const token = get().token;
    if (!token) return;

    set({ loading: true });
    try {
      const res = await axios.get(`${API_BASE}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ user: res.data });

      // บันทึกลง localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("user", JSON.stringify(res.data));
      }
    } catch (err) {
      console.error("❌ Failed to fetch user:", err);
      // ✅ ถ้า fetch ไม่ได้ ให้ลบ token ออก (token หมดอายุ)
      get().logout();
    } finally {
      set({ loading: false });
    }
  },
}));
