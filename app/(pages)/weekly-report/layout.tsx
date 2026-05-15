import React from "react";
import "./report-template.css";

import { Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
  adjustFontFallback: true,
});


export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <main className={`${manrope.className} bg-results pdf-report pdf-page`}>
                {children}
            </main>
        </>

    );
}
