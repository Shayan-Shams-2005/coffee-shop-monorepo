
export type ReturnRequestStatus = "pending" | "approved" | "rejected";

export type ReturnSortType = "newest" | "oldest";

export type ReturnStatusFilter =
  | "all"
  | ReturnRequestStatus;

export interface ReturnRequest {
  id: string;
  orderId: string;
  customer: string;
  product: string;
  quantity: number;
  price: string;
  time: string;
  createdAt: string;
  reason: string;
  description: string;
  images?: string[];
  status: ReturnRequestStatus;
  adminMessage?: string;
}

export interface ReturnStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
}
