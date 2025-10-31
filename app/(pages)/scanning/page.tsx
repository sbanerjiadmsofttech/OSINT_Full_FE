"use client";
import React, { Suspense, useEffect } from "react";
import "./styles.css";
import { LuLogOut } from "react-icons/lu";
import { FaBell } from "react-icons/fa";
import { IoMdMoon } from "react-icons/io";
import { signOut, useSession } from "next-auth/react";
import { IconCloud } from "@/components/ui/icon-cloud";
import { useSearchParams } from "next/navigation";

const icons = [
  "ai",
  "algorithm",
  "chrome",
  "cloud-download",
  "desktop",
  "gear",
  "globe-1",
  "gmail",
  "idea",
  "location",
  "lock-password",
  "person",
  "server",
  "sheild-broken",
  "shield-check",
  "shield-person",
  "shield-security",
  "telegram",
  "twitter",
  "wifi",
  "android",
  "facebook",
  "google",
  "html",
  "id-card",
];

const ScanningPage = () => {
  const { data: session } = useSession();
  const handleLogout = async () => {
    await signOut({ callbackUrl: "/login" });
  };
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("sessionId") || "";

  const getScanStatus = async (id: string) => {
    const response = await fetch(`/api/getScanStatus`, {
      method: "POST",
      body: JSON.stringify({ sessionId: id }),
    });
    const data = await response.json();
    console.log(data);
  };

  useEffect(() => {
    const intervalId = setInterval(() => getScanStatus(sessionId), 10000);

    return () => clearInterval(intervalId);
  }, [sessionId]);

  const images = icons.map((icon) => `/icon/custom/${icon}.svg`);
  return (
    <div className="scanning-page">
      <main className="main relative">
        <header className="header flex justify-between items-center">
          <h1></h1>
          <div className="flex items-center gap-4 px-5">
            <button>Dark Mode</button>
            <button className="text-xl text-[#A3A3A3] rounded-full p-2 border border-[#424242] bg-[#1D1F20]">
              <IoMdMoon />
            </button>
            <button className="text-xl text-[#A3A3A3] rounded-full p-2 border border-[#424242] bg-[#1D1F20]">
              <FaBell />
            </button>
            {session && session.user?.email && (
              <>
                <span className="text-lg pointer-events-none">
                  {session.user?.email}
                </span>
                <button
                  className="text-lg mr-3"
                  onClick={handleLogout}
                  title="Logout"
                >
                  <LuLogOut />
                </button>
              </>
            )}
          </div>
        </header>
        <div className="content">
          <div className="w-full py-5 flex justify-center">
            {/* <CircleAnimationsGrid className="w-[300px] h-[300px] mx-auto" /> */}
            <IconCloud images={images} width={300} height={300} />
          </div>
        </div>
      </main>
    </div>
  );
};

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ScanningPage />
    </Suspense>
  );
};

export default Page;
