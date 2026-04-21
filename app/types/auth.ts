export type UserRole =
  | "producer"
  | "collector"
  | "recycler"
  | "farmer"
  | "admin";

export interface User {
  id: number;
  username: string;
  email: string;

  role: UserRole;
  phone: string;
  address: string;

  latitude?: number;
  longitude?: number;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: User;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;

  role: UserRole;
  phone: string;
  address: string;

  latitude?: number;
  longitude?: number;
}