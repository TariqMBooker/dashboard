import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-gray-100">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r p-5">
        <h1 className="text-xl font-bold mb-6">My Dashboard</h1>

        <nav className="space-y-3 text-gray-600">
          <div className="hover:text-black cursor-pointer">Overview</div>
          <div className="hover:text-black cursor-pointer">Analytics</div>
          <div className="hover:text-black cursor-pointer">Properties</div>
          <div className="hover:text-black cursor-pointer">Settings</div>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        {children}
      </main>

    </div>
  );
}