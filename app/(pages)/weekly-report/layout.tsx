import React from "react";
import "./report-template.css";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="bg-results pdf-report pdf-page">{children}</main>
  );
}
