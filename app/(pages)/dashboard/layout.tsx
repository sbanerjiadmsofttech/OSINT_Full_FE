import React from "react";
import "./dashboard-styles.css";
import Sidebar from "@/components/dashboard/Sidebar";

import Header from "@/components/dashboard/Header";
import { DashboardProvider } from "@/components/dashboard/DashboardProvider";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard">
      <Sidebar />
      <main className="main">
        <Header />
        <DashboardProvider>{children}</DashboardProvider>
      </main>
    </div>
  );
}
