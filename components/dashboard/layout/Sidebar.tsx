"use client";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import { FaBars, FaChartPie, FaCog, FaHistory } from "react-icons/fa";
import { TbLayoutSidebarFilled, TbLayoutSidebar, TbShieldCog } from "react-icons/tb";
import { RiArrowDropDownLine } from "react-icons/ri";
import {
  MdHistory,
  MdOutlineArrowLeft,
  MdOutlineArrowRight,
} from "react-icons/md";
import { TiArrowSortedUp, TiArrowSortedDown } from "react-icons/ti";
import { BarChart2, BrickWallShield, ChartNoAxesCombined, Codesandbox, CodeSquare, Gauge, Globe, History, Menu, X } from "lucide-react";
import { FiCodesandbox } from "react-icons/fi";
import { useTheme } from "next-themes";
import { LuIdCard } from "react-icons/lu";

const Sidebar = () => {
  const { data: session } = useSession({ required: true });
  const { resolvedTheme } = useTheme();
  const router = useRouter();
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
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
              {typeof window !== "undefined" && (
                <Image
                  src={resolvedTheme === "dark" ? "/img/k2k-labs-logo-light.svg" : "/img/k2k-labs-logo-dark.svg"}
                  alt="logo"
                  width={100}
                  height={40}
                  priority
                />
              )}
            </Link>
          ) : (
            <Link href="/search" >
              <Image
                src={"/img/k2k-labs-logo-small.svg"}
                alt="logo"
                width={40}
                height={45}
                className="transition-all duration-300 h-[40px]"
              />
            </Link>
          )}

          {/* <button className="toggle-sidebar" onClick={toggleSidebar}>
            {sidebarExpanded ? (
              <MdOutlineArrowLeft className="text-2xl " />
            ) : (
              <MdOutlineArrowRight className="text-2xl" />
            )}
          </button> */}
        </div>
        <div className="list">
          <div

            className={`menu ${activePage === "" ? "active" : ""}`}
          >
            <Menu strokeWidth={2.25} className=" icon" onClick={toggleSidebar} />{" "}
            <span className="text flex-1">Quick Navigation</span>
            <X strokeWidth={1.5} className="close-icon" onClick={toggleSidebar} />
          </div>
          <div
            onClick={() => {
              setActivePage("");
            }}
            className={`link ${activePage === "" ? "active" : ""}`}
          >
            <Gauge className=" icon" />{" "}
            <span className="text flex-1">Overview</span>
            {/* <RiArrowDropDownLine /> */}
          </div>
          {useCases.includes("credential_exposure") && (

            <div
              onClick={() => {
                setActivePage("credential_exposure");
              }}
              className={`link ${activePage === "credential_exposure" ? "active" : ""}`}
            >
              <LuIdCard strokeWidth={1.25} className=" icon" />
              <span className="text flex-1">Credential Exposure</span>
            </div>
          )}
          {useCases.includes("spoofed_domains") && (
            <div
              onClick={() => {
                setActivePage("spoofed_domains");
              }}
              className={`link ${activePage === "spoofed_domains" ? "active" : ""}`}
            >
              <Globe strokeWidth={1.5} className=" icon" />{" "}
              <span className="text flex-1">Brand Reputation</span>
            </div>
          )}
          {useCases.includes("infrastructure") && (
            <div
              onClick={() => {
                setActivePage("infrastructure");
              }}
              className={`link ${activePage === "infrastructure" ? "active" : ""}`}
            >
              <TbShieldCog strokeWidth={1.5} className=" icon" />{" "}
              <span className="text flex-1">Infrastructure</span>
            </div>
          )}
          {/* <div className="sub-menu">
            {useCases.includes("credential_exposure") && (
              <div
                onClick={() => {
                  setActivePage("credential_exposure");
                }}
                className={`item ${activePage === "credential_exposure" ? "active" : ""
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
                className={`item ${activePage === "spoofed_domains" ? "active" : ""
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
                className={`item ${activePage === "infrastructure" ? "active" : ""
                  }`}
              >
                <span className="text flex-1">Infrastructure</span>
              </div>
            )}
          </div> */}
          <Link
            href={`/dashboard/search-history?sessionId=${sessionId}&inputType=${inputType}&searchQuery=${searchQuery}&useCases=${useCases}&activePage=search-history`}
            className={`link ${pathname === "/dashboard/search-history" ? "active" : ""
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
