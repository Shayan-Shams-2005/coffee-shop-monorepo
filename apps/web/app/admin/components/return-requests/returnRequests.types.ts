export type ReturnRequestStatus = "pending" | "approved" | "rejected";

export interface ReturnRequest {
  id: string;
  orderId: string;
  customer: string;
  customerAvatar: string;
  product: string;
  quantity: number;
  price: string;
  time: string;
  reason: string;
  description: string;
  images?: string[];
  status: ReturnRequestStatus;
  adminMessage?: string;
}