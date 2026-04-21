export type PaymentType = "collection" | "shop";
export type PaymentStatus = "pending" | "completed" | "failed";

export interface Payment {
  id: number;
  user: number;
  amount: number;
  payment_type: PaymentType;
  status: PaymentStatus;
  created_at: string;
}