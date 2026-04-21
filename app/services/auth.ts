import API from "../api/api";
import { AuthResponse, RegisterPayload, User } from "../types";

// 🔹 POST (Login)
export const login = async (data: { username: string; password: string }): Promise<AuthResponse> => {
  try {
    const response = await API.post<AuthResponse>("auth/login/", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 🔹 POST (Register)
export const register = async (data: RegisterPayload): Promise<AuthResponse> => {
  try {
    const response = await API.post<AuthResponse>("auth/register/", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 🔹 GET (Profile)
export const getProfile = async (token: string): Promise<User> => {
  try {
    const response = await API.get<User>("auth/profile/", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 🔹 PATCH (Update Profile)
export const updateProfile = async (data: Partial<User>, token: string): Promise<User> => {
  try {
    const response = await API.patch<User>("auth/profile/", data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};