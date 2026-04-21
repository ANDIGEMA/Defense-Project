import API from "../api/api";
import { Product } from "../types";

// 🔹 GET (Read data)
export const getProducts = async () => {
  const response = await API.get<Product[]>("products/");
  return response.data;
};

// 🔹 POST (Create data)
export const createOrder = async (data: any, token: string) => {
  const response = await API.post("orders/", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};