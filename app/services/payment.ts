import API from "../api/api";
import { Payment } from "../types";

// 🔹 GET (Read data)
export const getPayments = async (token: string): Promise<Payment[]> => {
  try {
    const response = await API.get<Payment[]>("payments/", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 🔹 POST (Create data)
export const createPayment = async (data: Partial<Payment>, token: string): Promise<Payment> => {
  try {
    const response = await API.post<Payment>("payments/", data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};