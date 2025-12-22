import React from "react";
import "./dashboard-styles.css";
import Sidebar from "@/components/dashboard/layout/Sidebar";

import Header from "@/components/dashboard/layout/Header";
import DashboardProvider from "@/components/dashboard/DashboardProvider";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard">
      <Sidebar />
      <main className="main">
        <DashboardProvider>
          <Header view={null} />
          {children}
        </DashboardProvider>
      </main>
    </div>
  );
}
