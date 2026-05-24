import { Sidebar } from "@/components/layout/Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <Sidebar />
      <div className="flex-1 lg:pl-64">
        <div className="max-w-6xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
