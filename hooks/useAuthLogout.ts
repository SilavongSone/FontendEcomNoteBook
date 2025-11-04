"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";

export function useAuthLogout() {
  const router = useRouter();
  const { setToken, setUser } = useAuthStore();

  const logout = () => {
    // ล้าง token & user ผ่าน store
    setToken(null);
    setUser(null);

    // redirect กลับหน้า login
    router.push("/login");
  };

  return { logout };
}
