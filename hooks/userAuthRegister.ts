"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "@/lib/api/auth/routes";
import { useAuthStore } from "@/lib/store/authStore"; // ✅ ใช้ store แทน localStorage
import type { User } from "@/types/users";

interface RegisterForm {
  name: string;
  email: string;
  password: string;
  phone?: string;
  village?: string;
  district?: string;
  province?: string;
}

interface RegisterResponse {
  success: boolean;
  message: string;
  user: User;
  token?: string;
}

export function useAuthRegister() {
  const router = useRouter();
  const { setToken, setUser, fetchUser } = useAuthStore();

  const [form, setForm] = useState<RegisterForm>({
    name: "",
    email: "",
    password: "",
    phone: "",
    village: "",
    district: "",
    province: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res: RegisterResponse = await registerUser(form);

      if (res.token) setToken(res.token); // ✅ เก็บ token ใน store
      if (res.user) setUser(res.user);    // ✅ เก็บ user ใน store

      alert(`🎉 ລົງທະບຽນສຳເລັດ! ຍິນດີຕ້ອນຮັບ ${res.user.name}`);

      // redirect ตาม role
      switch (res.user.role) {
        case "ADMIN":
        case "MANAGER":
        case "STAFF":
          router.push("/admin");
          break;
        default:
          router.push("/");
          break;
      }

      await fetchUser(); // fetch ข้อมูลล่าสุด

    } catch (err: any) {
      console.error("Register error:", err);
      const message = err.message || "ການລົງທະບຽນລົ້ມເຫຼວ";
      setError(message);
      alert(`⚠️ ${message}`);
    } finally {
      setLoading(false);
    }
  };

  return {
    form,
    loading,
    error,
    handleChange,
    handleRegister,
  };
}
