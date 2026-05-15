import React from "react";
import "@/app/styles/report-pdf-fonts.css";
import "./report-template.css";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="report-pdf-root bg-results pdf-report pdf-page">
      {children}
    </main>
  );
}
