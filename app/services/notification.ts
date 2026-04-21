import API from "../api/api";
import { Notification } from "../types";

// 🔹 GET (Read data)
export const getNotifications = async (token: string): Promise<Notification[]> => {
  try {
    const response = await API.get<Notification[]>("notifications/", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 🔹 PATCH (Update data)
export const markAsRead = async (id: number, token: string): Promise<any> => {
  try {
    const response = await API.patch(`notifications/${id}/read/`, undefined, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};