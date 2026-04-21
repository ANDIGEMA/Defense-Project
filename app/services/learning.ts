import API from "../api/api";
import { Lesson } from "../types";

// 🔹 GET (Read data)
export const getLessons = async () => {
  const response = await API.get<Lesson[]>("lessons/");
  return response.data;
};

// 🔹 GET (Read data)
export const getLessonById = async (id: number) => {
  const response = await API.get<Lesson>(`lessons/${id}/`);
  return response.data;
};
