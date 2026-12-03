
import { AdminTopBar } from "./components/AdminTopBar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#1A0F0C] transition-colors duration-300">
      <div className="min-h-screen flex flex-col w-full">
        <AdminTopBar />

        <main className="flex-1 w-full min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
