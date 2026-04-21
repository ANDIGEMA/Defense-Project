import API from "../api/api";
import { QRCode, QRScanPayload } from "../types";

// 🔹 GET (Read data)
export const getMyQRCode = async (token: string): Promise<QRCode> => {
  try {
    const response = await API.get<QRCode>("qrcode/", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 🔹 POST (Create data)
export const scanQRCode = async (data: QRScanPayload, token: string): Promise<any> => {
  try {
    const response = await API.post("qr/scan/", data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};