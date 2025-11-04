"use client";
import { useState, FormEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/api/auth/routes";
import { useAuthStore } from "@/lib/store/authStore";

interface FormData {
  email: string;
  password: string;
}

export function useAuthLogin() {
  const router = useRouter();
  const { setToken, setUser } = useAuthStore();

  const [formData, setFormData] = useState<FormData>({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // ✅ ล้าง error เมื่อพิมพ์
    if (error) setError(null);
  };

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    // ✅ Validation
    if (!formData.email || !formData.password) {
      setError("ກະລຸນາປ້ອນອີເມວ ແລະ ລະຫັດຜ່ານ");
      return;
    }

    setLoading(true);

    try {
      const res = await loginUser(formData.email, formData.password);
      
      // ✅ บันทึก token และ user
      setToken(res.token);
      setUser(res.user);

      // ✅ ล้างฟอร์ม
      setFormData({ email: "", password: "" });

      // ✅ Redirect ตาม role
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

    } catch (err: any) {
      console.error("Login error:", err);
      setError(err.message || "ເຂົ້າລະບົບບໍ່ສຳເລັດ");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ email: "", password: "" });
    setError(null);
  };

  return {
    formData,
    loading,
    error,
    handleChange,
    handleLogin,
    resetForm,
  };
}