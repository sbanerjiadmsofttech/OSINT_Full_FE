"use client";
import Image from "next/image";
import React from "react";
import "./dashboard-styles.css";
import Sidebar from "@/components/dashbaord/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard">
      <Sidebar />
      <main className="main">
        <header className="header">
          <h1>Dashboard</h1>
        </header>
        {children}
      </main>
    </div>
  );
}
