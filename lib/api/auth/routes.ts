import axios from "axios";
import type { LoginResponse } from "@/types/users";

// อ่านค่า base URL จาก .env (ใช้ NEXT_PUBLIC_ เพื่อให้ Next.js เห็น)
const API_BASE = process.env.NEXT_PUBLIC_API_URL;

/**
 * 🔐 Login User
 * ส่ง email + password ไปที่ backend แล้วรับ token + user กลับมา
 */
export const loginUser = async (email: string, password: string): Promise<LoginResponse> => {
  try {
    const res = await axios.post<LoginResponse>(
      `${API_BASE}/auth/login`,
      { email, password },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    return res.data;
  } catch (err: unknown) {
    if (axios.isAxiosError(err)) {
      const message = err.response?.data?.error || "Login failed";
      throw new Error(message);
    }
    throw new Error("Unexpected error occurred");
  }
};

/**
 * 🧾 Register New User
 * สามารถใช้ร่วมกับ useAuthRegister
 */
export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
  phone?: string;
  village?: string;
  district?: string;
  province?: string;
}) => {
  try {
    const res = await axios.post(`${API_BASE}/auth/register`, data, {
      headers: { "Content-Type": "application/json" },
    });

    return res.data;
  } catch (err: unknown) {
    if (axios.isAxiosError(err)) {
      const message = err.response?.data?.error || "Registration failed";
      throw new Error(message);
    }
    throw new Error("Unexpected error occurred");
  }
};
