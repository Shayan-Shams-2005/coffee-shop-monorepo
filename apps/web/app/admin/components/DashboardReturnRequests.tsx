
"use client";

import { useState } from "react";

import type {
  ReturnRequest,
  ReturnRequestStatus,
} from "./return-requests/returnRequests.types";

import { INITIAL_RETURN_REQUESTS } from "./return-requests/returnRequests.constants";

import { ReturnRequestsList } from "./return-requests/ReturnRequestsList";
import { ReturnRequestDetailsModal } from "./return-requests/ReturnRequestDetailsModal";
import { ReturnRequestDecisionModal } from "./return-requests/ReturnRequestDecisionModal";

export function DashboardReturnRequests() {
  const [requests, setRequests] = useState(INITIAL_RETURN_REQUESTS);

  const [selectedRequest, setSelectedRequest] =
    useState<ReturnRequest | null>(null);

  const [decisionRequest, setDecisionRequest] =
    useState<ReturnRequest | null>(null);

  const [decisionToConfirm, setDecisionToConfirm] =
    useState<ReturnRequestStatus | null>(null);

  const [adminMessageDraft, setAdminMessageDraft] = useState("");

  // درخواست‌هایی که در حال اجرای انیمیشن خروج هستند
  const [removingRequestIds, setRemovingRequestIds] = useState<string[]>([]);

  const pendingCount = requests.filter(
    (request) => request.status === "pending"
  ).length;

  const canSubmitMessage = adminMessageDraft.trim().length > 0;

  // ==========================================
  // Details Modal
  // ==========================================

  const openRequestDetails = (request: ReturnRequest) => {
    setSelectedRequest(request);
    setAdminMessageDraft("");
  };

  const closeDetailsModal = () => {
    setSelectedRequest(null);
    setAdminMessageDraft("");
  };

  // ==========================================
  // Decision Modal
  // ==========================================

  const openDecisionModal = (
    request: ReturnRequest,
    decision: ReturnRequestStatus
  ) => {
    setDecisionRequest(request);
    setDecisionToConfirm(decision);
    setAdminMessageDraft("");
  };

  // اجرای مستقیم تأیید یا رد از داخل پنجره جزئیات
  const openDecisionFromDetails = (decision: ReturnRequestStatus) => {
    if (
      !selectedRequest ||
      selectedRequest.status !== "pending" ||
      !canSubmitMessage
    ) {
      return;
    }

    const request = selectedRequest;
    const message = adminMessageDraft.trim();

    // اجرای مستقیم عملیات بدون باز کردن پنجره دوم
    updateRequestStatus(request, decision, message);
  };

  const closeDecisionModal = () => {
    setDecisionRequest(null);
    setDecisionToConfirm(null);
    setAdminMessageDraft("");
  };

  // ==========================================
  // Update Status & Remove With Smooth FLIP Animation
  // ==========================================

  const updateRequestStatus = (
    request: ReturnRequest | null = decisionRequest,
    decision: ReturnRequestStatus | null = decisionToConfirm,
    messageDraft: string = adminMessageDraft
  ) => {
    if (!request || !decision) return;

    const message = messageDraft.trim();

    if (!message || removingRequestIds.includes(request.id)) return;

    const requestId = request.id;

    // پیدا کردن نسخه دسکتاپ و موبایل درخواست
    const targetElements = Array.from(
      document.querySelectorAll<HTMLElement>(
        `[data-return-request-id="${requestId}"]`
      )
    );

    // ثبت وضعیت و پیام ادمین
    setRequests((previous) =>
      previous.map((item) =>
        item.id === requestId
          ? {
              ...item,
              status: decision,
              adminMessage: message,
            }
          : item
      )
    );

    setRemovingRequestIds((previous) => [...previous, requestId]);

    // بستن پنجره‌های باز
    setSelectedRequest(null);
    closeDecisionModal();

    // انیمیشن خروج نرم‌تر
    targetElements.forEach((element) => {
      element.style.transition =
        "opacity 420ms cubic-bezier(0.22, 1, 0.36, 1), transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";

      element.style.opacity = "0";
      element.style.transform = "translateX(18px) scale(0.985)";
      element.style.pointerEvents = "none";
    });

    // پس از پایان انیمیشن خروج
    window.setTimeout(() => {
      // ثبت موقعیت فعلی ردیف‌های باقی‌مانده
      const siblingPositions = new Map<HTMLElement, number>();

      targetElements.forEach((target) => {
        const parent = target.parentElement;

        if (!parent) return;

        Array.from(parent.children).forEach((child) => {
          const element = child as HTMLElement;

          if (
            element === target ||
            !element.hasAttribute("data-return-request-id")
          ) {
            return;
          }

          siblingPositions.set(
            element,
            element.getBoundingClientRect().top
          );
        });
      });

      // حذف درخواست از لیست
      setRequests((previous) =>
        previous.filter((item) => item.id !== requestId)
      );

      setRemovingRequestIds((previous) =>
        previous.filter((id) => id !== requestId)
      );

      // محاسبه موقعیت جدید ردیف‌ها
      requestAnimationFrame(() => {
        siblingPositions.forEach((oldTop, element) => {
          const newTop = element.getBoundingClientRect().top;
          const difference = oldTop - newTop;

          if (Math.abs(difference) < 1) return;

          // قرار دادن ردیف در موقعیت قبلی به‌صورت موقت
          element.style.transition = "none";
          element.style.transform = `translateY(${difference}px)`;
        });

        // اجرای حرکت نرم به موقعیت جدید
        requestAnimationFrame(() => {
          siblingPositions.forEach((_, element) => {
            element.style.transition =
              "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)";

            element.style.transform = "translateY(0)";
          });

          // پاک‌سازی استایل‌های موقت
          window.setTimeout(() => {
            siblingPositions.forEach((_, element) => {
              element.style.transition = "";
              element.style.transform = "";
            });
          }, 550);
        });
      });
    }, 420);
  };

  // ==========================================
  // Render
  // ==========================================

  return (
    <>
      <ReturnRequestsList
        requests={requests}
        removingRequestIds={removingRequestIds}
        pendingCount={pendingCount}
        onOpenDetails={openRequestDetails}
        onOpenDecision={openDecisionModal}
      />

      <ReturnRequestDetailsModal
        request={selectedRequest}
        adminMessageDraft={adminMessageDraft}
        canSubmitMessage={canSubmitMessage}
        onMessageChange={setAdminMessageDraft}
        onClose={closeDetailsModal}
        onDecision={openDecisionFromDetails}
      />

      <ReturnRequestDecisionModal
        request={decisionRequest}
        decision={decisionToConfirm}
        adminMessageDraft={adminMessageDraft}
        canSubmitMessage={canSubmitMessage}
        onMessageChange={setAdminMessageDraft}
        onClose={closeDecisionModal}
        onConfirm={() => updateRequestStatus()}
      />
    </>
  );
}
