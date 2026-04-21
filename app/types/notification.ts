export type NotificationType =
  | "PICKUP_REQUEST"
  | "PAYMENT_ALERT"
  | "QR_SCAN_REQUIRED"
  | "NEW_STOCK";

export interface Notification {
  id: number;
  type: NotificationType;
  message: string;
  role_target: string[];
  user: number;
  is_read: boolean;
  created_at: string;
}