
export type UserCommentStatus = "pending" | "approved" | "reported";

export type UserCommentReport = {
  id: string;
  reason: string;
  date: string;
};

export type UserComment = {
  id: string;
  userName: string;
  userAvatar: string;
  productName: string;
  productImage: string;
  rating: number;
  comment: string;
  date: string;
  status: UserCommentStatus;
  likes: number;
  dislikes: number;
  reports: UserCommentReport[];
};
