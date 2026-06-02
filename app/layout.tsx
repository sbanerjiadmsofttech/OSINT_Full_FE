import type { Metadata } from "next";
import { headers } from "next/headers";
import localFont from "next/font/local";
import "./globals.css";
import Providers from "../components/providers";
import {
  Montserrat,
  Plus_Jakarta_Sans,
  Poppins,
  Manrope,
} from "next/font/google";
// import { Toaster } from "@/components/ui/sonner";
import toast, { Toaster } from "react-hot-toast";
// import { TooltipProvider } from "@/components/ui/tooltip";

// const geistSans = localFont({
//   src: "./fonts/GeistVF.woff",
//   variable: "--font-geist-sans",
//   weight: "100 900",
// });
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const poppins = Poppins({
  subsets: ["latin"], // Customize as needed
  weight: ["400", "500", "600", "700"], // Specify font weights
  style: ["normal", "italic"], // Specify styles
  display: "swap", // Controls font-display behavior
});

const montserrat = Montserrat({
  subsets: ["latin"], // Customize as needed
  weight: ["300", "400", "500", "600", "700", "800"], // Specify font weights
  style: ["normal", "italic"], // Specify styles
  display: "swap", // Controls font-display behavior
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"], // Customize as needed
  weight: ["200", "300", "400", "500", "600", "700", "800"], // Specify font weights
  style: ["normal", "italic"], // Specify styles
  display: "swap", // Controls font-display behavior
});

const manrope = Manrope({
  subsets: ["latin"], // Customize as needed
  weight: ["200", "300", "400", "500", "600", "700", "800"], // Specify font weights
  style: ["normal"], // Specify styles
  display: "swap", // Controls font-display behavior
  variable: "--font-manrope",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://horizon.infoseck2k.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "K2K Horizon",
  description:
    "External intelligence for domains, brands, and attack surfaces. Surface exposures. Prioritize risk. Act with confidence.",
  openGraph: {
    title: "K2K Horizon",
    description:
      "External intelligence for domains, brands, and attack surfaces. Surface exposures. Prioritize risk. Act with confidence.",
    url: "/",
    siteName: "K2K Horizon",
    images: [
      {
        url: "/img/k2k-horizon-thumbnail.png",
        width: 1200,
        height: 630,
        alt: "K2K Horizon preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "K2K Horizon",
    description:
      "External intelligence for domains, brands, and attack surfaces. Surface exposures. Prioritize risk. Act with confidence.",
    images: ["/img/k2k-horizon-thumbnail.png"],
  },
  icons: {
    icon: "/icon/favicon/favicon.ico",
    shortcut: "/icon/favicon/favicon.ico",
    apple: "/icon/favicon/apple-touch-icon.png",
    other: [
      {
        rel: "icon",
        url: "/icon/favicon/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
  },
};

function isPdfReportPath(pathname: string) {
  return pathname === "/weekly-report" || pathname === "/report";
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = headers().get("x-pathname") ?? "";
  const isPdfReport = isPdfReportPath(pathname);
  const bodyClass = isPdfReport
    ? "antialiased pdf-print-root"
    : `${geistMono.className} ${poppins.className} ${montserrat.className} ${plusJakartaSans.className} ${manrope.variable} antialiased`;

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={bodyClass}>
        <Providers>{children}</Providers>
        {/* <Toaster
          toastOptions={{
            className: "bg-red-500 text-white border border-neutral-700",
            descriptionClassName: "text-sm text-neutral-400",
            duration: 4000,
          }} 
        />*/}
        <Toaster />
      </body>
    </html>
  );
}
