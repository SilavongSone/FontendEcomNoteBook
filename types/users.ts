export type UserRole = "ADMIN" | "STAFF" | "MANAGER" | "CUSTOMER";

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  village?: string;
  district?: string;
  province?: string;
  country: string;
  isActive: boolean;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}


export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message?: string;
  token: string;
  user: User;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  phone?: string;
  village?: string;
  district?: string;
  province?: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  user: User;
}
