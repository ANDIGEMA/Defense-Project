import API from "../api/api";
import { Training } from "../types";

// 🔹 GET (Read data)
export const getTrainings = async () => {
  const response = await API.get<Training[]>("trainings/");
  return response.data;
};

// 🔹 POST (Create data)
export const joinTraining = async (id: number, token: string) => {
  const response = await API.post(`trainings/${id}/join/`, undefined, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};