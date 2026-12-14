
"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import type {
  UserComment,
  UserCommentStatus,
} from "./user-comments/userComments.types";

import { INITIAL_COMMENTS } from "./user-comments/userComments.constants";

import { UserCommentsList } from "./user-comments/UserCommentsList";

// ==========================================
// Component
// ==========================================

export function DashboardUserComments() {
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [removingCommentIds, setRemovingCommentIds] = useState<string[]>([]);

  // ==========================================
  // Update Comment Status
  // ==========================================

  const updateCommentStatus = (
    comment: UserComment,
    status: UserCommentStatus
  ) => {
    if (removingCommentIds.includes(comment.id)) return;

    setComments((previous) =>
      previous.map((item) =>
        item.id === comment.id ? { ...item, status } : item
      )
    );
  };

  // ==========================================
  // Remove Comment
  // ==========================================

  const removeComment = (comment: UserComment) => {
    if (removingCommentIds.includes(comment.id)) return;

    const commentId = comment.id;

    const targetElements = Array.from(
      document.querySelectorAll<HTMLElement>(
        `[data-user-comment-id="${commentId}"]`
      )
    );

    setRemovingCommentIds((previous) => [...previous, commentId]);

    targetElements.forEach((element) => {
      element.style.transition =
        "opacity 420ms cubic-bezier(0.22, 1, 0.36, 1), transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";

      element.style.opacity = "0";
      element.style.transform = "translateX(18px) scale(0.985)";
      element.style.pointerEvents = "none";
    });

    window.setTimeout(() => {
      setComments((previous) =>
        previous.filter((item) => item.id !== commentId)
      );

      setRemovingCommentIds((previous) =>
        previous.filter((id) => id !== commentId)
      );
    }, 420);
  };

  // ==========================================
  // Render
  // ==========================================

  return (
    <section className="space-y-5" dir="rtl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-1.5 h-7 rounded-full bg-[#C68E58] shrink-0" />

          <div className="min-w-0">
            <h2 className="text-xl font-black text-[#4A3022] dark:text-[#EAE0D5]">
              نظرات کاربران
            </h2>

            <p className="text-xs font-medium text-[#9A8878] dark:text-[#A99585] mt-1">
              بررسی، تأیید و مدیریت نظرات ثبت‌شده توسط کاربران
            </p>
          </div>
        </div>

        <Link
          href="/admin/reviews"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold text-[#A96F43] dark:text-[#D9A477] bg-[#F5EBDD] dark:bg-[#352116] hover:bg-[#EEDCC6] dark:hover:bg-[#442B1B] transition-all duration-300 group shrink-0 cursor-pointer"
        >
          مشاهده همه

          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
        </Link>
      </div>

      {/* Comments List */}
        <UserCommentsList
    comments={comments}
    removingCommentIds={removingCommentIds}
    onApprove={(comment) =>
        updateCommentStatus(comment, "approved")
    }
    onReject={removeComment}
    onDelete={removeComment}
    />
    </section>
  );
}
