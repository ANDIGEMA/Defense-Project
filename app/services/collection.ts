import API from "../api/api";
import { Collection } from "../types";

// 🔹 POST (Create data)
export const createCollection = async (data: Partial<Collection>, token: string): Promise<Collection> => {
  try {
    const response = await API.post<Collection>("collections/", data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 🔹 PATCH (Update data)
export const updateCollection = async (id: number, data: Partial<Collection>, token: string): Promise<Collection> => {
  try {
    const response = await API.patch<Collection>(`collections/${id}/`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 🔹 GET (Read data)
export const getCollections = async (token: string): Promise<Collection[]> => {
  try {
    const response = await API.get<Collection[]>("collections/", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};