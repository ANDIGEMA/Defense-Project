export type WasteStatus = "pending" | "accepted" | "collected" | "completed";

export interface WasteRequest {
  id: number;
  producer: number;
  waste_type: string;
  quantity: number;
  latitude: number;
  longitude: number;
  status: WasteStatus;
  created_at: string;
}