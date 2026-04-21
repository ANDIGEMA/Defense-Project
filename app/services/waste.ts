import API from "../api/api";
import { WasteRequest } from "../types";

// 🔹 POST (Create data)
export const createWasteRequest = async (data: Partial<WasteRequest>, token: string) => {
  const response = await API.post<WasteRequest>("waste-requests/", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// 🔹 GET (Read data)
export const getWasteRequests = async (token: string) => {
  const response = await API.get<WasteRequest[]>("waste-requests/", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

// 🔹 PATCH (Update data)
export const updateWasteRequest = async (id: number, data: Partial<WasteRequest>, token: string) => {
  const response = await API.patch<WasteRequest>(`waste-requests/${id}/`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};