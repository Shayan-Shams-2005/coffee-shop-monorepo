
"use client";

import { useState, type ReactNode } from "react";

import { AdminTopBar } from "./components/AdminTopBar";
import { AdminSidebar } from "./components/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#FFFCF8] dark:bg-[#1A0F0C] transition-colors duration-300"
    >
      <div className="flex min-h-screen w-full">
        {/* Sidebar */}
        <AdminSidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />

        {/* Main Content */}
        <div className="flex-1 min-w-0 flex flex-col">
          <AdminTopBar
            onMenuClick={() => setMobileOpen(true)}
          />

          <main className="flex-1 w-full min-w-0">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
