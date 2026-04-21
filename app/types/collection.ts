export type CollectionStatus = "pending" | "accepted" | "declined";

export interface Collection {
  id: number;
  collector: number;
  waste_request: number;
  status: CollectionStatus;
  picked_up: boolean;
  delivered: boolean;
  created_at: string;
}