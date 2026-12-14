
"use client";

import { useMemo, useState } from "react";

import { ReturnsHeader } from "./components/ReturnsHeader";
import { ReturnsStats } from "./components/ReturnsStats";
import { ReturnsToolbar } from "./components/ReturnsToolbar";
import { ReturnsTable } from "./components/ReturnsTable";
import { ReturnDetailsModal } from "./components/ReturnDetailsModal";

import { INITIAL_RETURN_REQUESTS, getReturnStats } from "./data/returnsMockData";

import type {
  ReturnRequest,
  ReturnRequestStatus,
  ReturnSortType,
  ReturnStatusFilter,
} from "./types";

export default function AdminReturnsPage() {
  const [requests, setRequests] = useState<ReturnRequest[]>(
    INITIAL_RETURN_REQUESTS
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<ReturnStatusFilter>("all");

  const [sortType, setSortType] =
    useState<ReturnSortType>("newest");

  const [selectedRequest, setSelectedRequest] =
    useState<ReturnRequest | null>(null);

  // ==========================================
  // Statistics
  // ==========================================

  const stats = useMemo(
    () => getReturnStats(requests),
    [requests]
  );

  // ==========================================
  // Search, Filter & Sort
  // ==========================================

  const filteredRequests = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLocaleLowerCase("fa");

    let result = [...requests];

    if (normalizedSearch) {
      result = result.filter((request) => {
        const searchableValues = [
          request.id,
          request.orderId,
          request.customer,
          request.product,
          request.reason,
        ];

        return searchableValues.some((value) =>
          value.toLocaleLowerCase("fa").includes(normalizedSearch)
        );
      });
    }

    if (statusFilter !== "all") {
      result = result.filter(
        (request) => request.status === statusFilter
      );
    }

    result.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

      return sortType === "newest"
        ? dateB - dateA
        : dateA - dateB;
    });

    return result;
  }, [requests, searchQuery, statusFilter, sortType]);

  // ==========================================
  // Reset Filters
  // ==========================================

  const handleResetFilters = () => {
    setSearchQuery("");
    setStatusFilter("all");
    setSortType("newest");
  };

  // ==========================================
  // Open Details
  // ==========================================

  const handleViewDetails = (request: ReturnRequest) => {
    setSelectedRequest(request);
  };

  // ==========================================
  // Update Request Status
  // ==========================================

  const handleDecision = (
    id: string,
    status: ReturnRequestStatus,
    message: string
  ) => {
    setRequests((previous) =>
      previous.map((request) =>
        request.id === id
          ? {
              ...request,
              status,
              adminMessage: message,
            }
          : request
      )
    );

    setSelectedRequest(null);
  };

  return (
    <div
      className="
        max-w-[1400px] mx-auto w-full
        px-4 sm:px-6
        py-8 md:py-12
        space-y-7
        animate-in fade-in duration-500
        text-[#4A3022] dark:text-[#EAE0D5]
      "
      dir="rtl"
    >
      {/* Header */}

      <ReturnsHeader />

      {/* Statistics */}

      <ReturnsStats stats={stats} />

      {/* Main Content */}

      <main className="space-y-5 min-w-0">
        <ReturnsToolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          sortType={sortType}
          onSortChange={setSortType}
          resultCount={filteredRequests.length}
        />

        <ReturnsTable
          requests={filteredRequests}
          onViewDetails={handleViewDetails}
          onResetFilters={handleResetFilters}
        />
      </main>

      {/* Details Modal */}

      <ReturnDetailsModal
        request={selectedRequest}
        onClose={() => setSelectedRequest(null)}
        onDecision={handleDecision}
      />
    </div>
  );
}
