"use client";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import { TbShieldCog } from "react-icons/tb";
import {
} from "react-icons/md";
import { Gauge, History, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { LuGauge, LuGlobe, LuIdCard } from "react-icons/lu";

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
  const [isThemeMounted, setIsThemeMounted] = useState(false);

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

  useEffect(() => {
    setIsThemeMounted(true);
  }, []);

  const searchThemeClass: "unset" | "dark" | "light" =
    !isThemeMounted
      ? "unset"
      : resolvedTheme === "dark"
        ? "dark"
        : resolvedTheme === "light"
          ? "light"
          : "unset";
  return (
    <aside className={`sidebar ${sidebarExpanded ? "expanded" : ""}`}>
      <div className="content">
        <div className="header">
          {sidebarExpanded ? (

            // <Link href="/search">
            <Image
              src={searchThemeClass === "dark" ? "/img/k2k-horizon-logo-light.svg" : searchThemeClass === "light" ? "/img/k2k-horizon-logo-dark.svg" : "/img/k2k-labs-logo-small.svg"}
              alt="logo"
              width={searchThemeClass === "dark" ? 100 : searchThemeClass === "light" ? 100 : 40}
              height={40}
              priority
              onClick={() => router.push("/search")}
              className="cursor-pointer"
            />
            // </Link>
          ) : (
            <Image
              src={"/img/k2k-labs-logo-small.svg"}
              alt="logo"
              width={45}
              height={40}
              priority
              onClick={() => router.push("/search")}
              className="cursor-pointer"
            />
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
            <LuGauge strokeWidth={2} className=" icon" />{" "}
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
              <LuIdCard strokeWidth={2} className=" icon" />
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
              <LuGlobe strokeWidth={1.5} className=" icon" />{" "}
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
              <TbShieldCog strokeWidth={2} className=" icon" />{" "}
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
