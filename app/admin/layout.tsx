import type { Metadata } from "next";
import AdminHeader from "@/components/ui/admin-header";
import AdminSidebar from "@/components/ui/admin-sidebar";
import AdminFooter from "@/components/ui/admin-footer";

export const metadata: Metadata = {
  title: "Admin Dashboard - HVAC Polar Bear",
  description: "Admin panel for HVAC Polar Bear",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <div className="flex flex-1">
        <AdminSidebar />

        {/* Main Content */}
        <main className="flex-1 flex flex-col">
          <AdminHeader />
          <div className="flex-1 p-6">
            {children}
          </div>
          <AdminFooter />
        </main>
      </div>
    </div>
  );
}
