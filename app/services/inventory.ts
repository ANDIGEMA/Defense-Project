import API from "../api/api";
import { Inventory } from "../types";

// 🔹 GET (Read data)
export const getInventory = async (token: string): Promise<Inventory[]> => {
  try {
    const response = await API.get<Inventory[]>("inventory/", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 🔹 PATCH (Update data)
export const updateInventoryItem = async (id: number, data: Partial<Inventory>, token: string): Promise<Inventory> => {
  try {
    const response = await API.patch<Inventory>(`inventory/${id}/`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};