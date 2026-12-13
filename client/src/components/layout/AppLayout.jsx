import { useState, Suspense } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";
import Loader from "../common/Loader";

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-64">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="mx-auto max-w-400 p-4 sm:p-6 lg:p-8">
          <Suspense
            fallback={
              <Loader message="Loading page..." />
            }
          >
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}