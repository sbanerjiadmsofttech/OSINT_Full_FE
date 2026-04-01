// import React from "react";
import "./profile-styles.css";
import Sidebar from "@/components/profile/layout/Sidebar";

import Header from "@/components/profile/layout/Header";
// import DashboardProvider from "@/components/dashboard/DashboardProvider";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard">
      <Sidebar />
      <main className="main p-5">
        {/* <DashboardProvider> */}
        <Header view={"profile"} />
        {children}
        {/* </DashboardProvider> */}
      </main>
    </div>
  );
}
