"use client";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { Suspense, useState } from "react";
import { FaBars } from "react-icons/fa";
import { TbLayoutSidebarFilled, TbLayoutSidebar } from "react-icons/tb";

const Sidebar = () => {
  const { data: session } = useSession();
  const router = useRouter();
  const [sidebarExpanded, setSidebarExpanded] = useState(true);

  const toggleSidebar = () => {
    setSidebarExpanded(!sidebarExpanded);
  };
  return (
    <aside className={`sidebar ${sidebarExpanded ? "expanded" : ""}`}>
      <div className="content">
        <div className="header">
          <Image src="/icon/logo-dark.svg" alt="logo" width={130} height={60} />
          <button className="toggle-sidebar" onClick={toggleSidebar}>
            {sidebarExpanded ? (
              <TbLayoutSidebarFilled className="text-2xl " />
            ) : (
              <TbLayoutSidebar className="text-2xl" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Sidebar />
    </Suspense>
  );
};
export default Page;
