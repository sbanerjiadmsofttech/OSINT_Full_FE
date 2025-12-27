"use client";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import { FaBars, FaChartPie, FaCog, FaHistory } from "react-icons/fa";
import { TbLayoutSidebarFilled, TbLayoutSidebar } from "react-icons/tb";
import { RiArrowDropDownLine } from "react-icons/ri";
import {
  MdHistory,
  MdOutlineArrowLeft,
  MdOutlineArrowRight,
} from "react-icons/md";
import { TiArrowSortedUp, TiArrowSortedDown } from "react-icons/ti";
import { Gauge, History } from "lucide-react";

const Sidebar = () => {
  const { data: session } = useSession({ required: true });
  const router = useRouter();
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const pathname = usePathname();
  const toggleSidebar = () => {
    setSidebarExpanded(!sidebarExpanded);
  };
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("sessionId") || "";
  const inputType = searchParams.get("inputType") || "";
  const searchQuery = searchParams.get("searchQuery") || "";
  const useCases = searchParams.get("useCases") || "";
  const activePage = searchParams.get("activePage") || "";
  const setActivePage = (page: string) => {
    const params = new URLSearchParams(Array.from(searchParams.entries()));
    params.set("activePage", page);
    router.push(`/dashboard?${params.toString()}`);
  };

  useEffect(() => {
    // if (!activePage) {
    //   setActivePage("credential_exposure");
    // }
  }, [activePage]);
  return (
    <aside className={`sidebar ${sidebarExpanded ? "expanded" : ""}`}>
      <div className="content">
        <div className="header">
          {sidebarExpanded ? (
            <Link href="/search">
              <Image
                src={"/icon/logo-dark.svg"}
                alt="logo"
                width={100}
                height={40}
                priority
              />
            </Link>
          ) : (
            <Link href="/search">
              <Image
                src={"/icon/logo-dark-small.svg"}
                alt="logo"
                width={36}
                height={36}
              />
            </Link>
          )}

          <button className="toggle-sidebar" onClick={toggleSidebar}>
            {sidebarExpanded ? (
              <MdOutlineArrowLeft className="text-2xl " />
            ) : (
              <MdOutlineArrowRight className="text-2xl" />
            )}
          </button>
        </div>
        <div className="list">
          <div
            onClick={() => {
              setActivePage("");
            }}
            className={`link ${pathname === "/dashboard" ? "active" : ""}`}
          >
            <Gauge className=" icon" />{" "}
            <span className="text flex-1">Dashboard</span>
            <RiArrowDropDownLine />
          </div>
          <div className="sub-menu">
            {useCases.includes("credential_exposure") && (
              <div
                onClick={() => {
                  setActivePage("credential_exposure");
                }}
                className={`item ${
                  activePage === "credential_exposure" ? "active" : ""
                }`}
              >
                <span className="text flex-1">Credential Exposure</span>
              </div>
            )}
            {useCases.includes("spoofed_domains") && (
              <div
                onClick={() => {
                  setActivePage("spoofed_domains");
                }}
                className={`item ${
                  activePage === "spoofed_domains" ? "active" : ""
                }`}
              >
                <span className="text flex-1">Brand Reputation</span>
              </div>
            )}
            {useCases.includes("infrastructure") && (
              <div
                onClick={() => {
                  setActivePage("infrastructure");
                }}
                className={`item ${
                  activePage === "infrastructure" ? "active" : ""
                }`}
              >
                <span className="text flex-1">Infrastructure</span>
              </div>
            )}
          </div>
          <Link
            href={`/dashboard/search-history?sessionId=${sessionId}&inputType=${inputType}&searchQuery=${searchQuery}&useCases=${useCases}&activePage=search-history`}
            className={`link ${
              pathname === "/dashboard/search-history" ? "active" : ""
            }`}
          >
            <History className=" icon" />
            <span className="text flex-1">History</span>
            {/* <RiArrowDropDownLine /> */}
          </Link>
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
