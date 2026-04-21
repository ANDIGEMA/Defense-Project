import API from "../api/api";
import { User } from "../types";

// 🔹 GET (Read data)
export const getUsers = async (token: string) => {
  const response = await API.get<User[]>("users/", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// 🔹 GET (Read data)
export const getUserById = async (id: number, token: string) => {
  const response = await API.get<User>(`users/${id}/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};