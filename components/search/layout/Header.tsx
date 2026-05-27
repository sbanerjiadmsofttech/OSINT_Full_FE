"use client";
import React, { Suspense, useEffect, useState } from "react";
import { IoMdMoon } from "react-icons/io";
import { FaBell } from "react-icons/fa";
import { signOut, useSession } from "next-auth/react";
import { LuLogOut } from "react-icons/lu";
import { useRouter, useSearchParams } from "next/navigation";
import { TbHomeSearch } from "react-icons/tb";
import UpgradeToPremiumBtn from "@/components/customComponents/UpgradeToPremiumBtn";
// import { useDashboard } from "../DashboardProvider";
import { useTheme } from "next-themes";
import { Bell, ChevronLeft, Home, HomeIcon, House } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link";
import Image from "next/image";

const Header = ({ view }: { view: string | null }) => {
    const { data: session } = useSession({ required: true });
    const [isThemeMounted, setIsThemeMounted] = useState(false);


    // const { data } = useDashboard();
    const router = useRouter();

    const { theme, setTheme, resolvedTheme } = useTheme();
    const handleLogout = async () => {
        await signOut({ callbackUrl: "/login" });
    };

    // console.log("userType", data.userType);
    // console.log("theme", theme);
    // console.log("resolvedTheme", resolvedTheme);
    // console.log("--------------------------------");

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
        <header className="header flex justify-between items-center z-10 border-b border-[var(--separator-color)]">
            <div className="flex items-center gap-3 mx-4">
                {/* 
                  Prevent hydration mismatch: only show logo after mount in the client.
                  Use useState/useEffect to trigger re-render after hydration (client-side) and select correct logo.
                */}
                {/* {typeof window !== "undefined" ? ( */}
                <Image
                    src={searchThemeClass === "dark" ? "/img/k2k-horizon-logo-light.svg" : searchThemeClass === "light" ? "/img/k2k-horizon-logo-dark.svg" : "/img/k2k-labs-logo-small.svg"}
                    alt="logo"
                    width={searchThemeClass === "dark" ? 100 : searchThemeClass === "light" ? 100 : 40}
                    height={40}
                    priority
                    onClick={() => router.push("/")}
                    className="cursor-pointer"
                />
                {/* ) : null} */}
                {/* <button className="text-[--theme-text-secondary]">
                    <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2 text-sm text-[--theme-text-secondary]">
                    <button onClick={() => router.push("/search")} className="text-[--theme-text-secondary]">
                        <Home className="w-4 h-4" />
                    </button>
                    /<button onClick={() => router.push("/search")} className="text-[--theme-text]">Search</button>{" "}
                    /
                    <button className="text-[--theme-text]">
                        {activePage === "credential_exposure"
                            ? "Credential Exposure"
                            : activePage === "spoofed_domains"
                                ? "Brand Reputation"
                                : activePage === "infrastructure"
                                    ? "Infrastructure"
                                    : activePage === "account"
                                        ? "Account"
                                        : ""}
                    </button>
                </div> */}
            </div>
            <div className="flex items-center gap-4 px-5">
                {/* <button>Dark Mode</button> */}
                {session?.user?.userType === 0 ? (
                    <UpgradeToPremiumBtn className="text-[14px]" />
                ) : null}

                {/* <button
        // onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        > */}

                <ThemeToggle className=" border-none" theme={theme} setTheme={setTheme} />
                {/* </button> */}
                <button className="text-[--theme-text]">
                    <Bell className="w-4 h-4" />
                </button>
                {session && session.user?.name && (
                    <>
                        <span className="text-sm  text-[--theme-text]">
                            {/* {session.user?.name} */}
                            <DropdownMenu >
                                <DropdownMenuTrigger asChild>
                                    <button className="text-sm text-[--theme-text]">{session.user?.name}</button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-[200px]">
                                    <DropdownMenuGroup>
                                        <DropdownMenuLabel className="text-[10px] text-[--theme-text-secondary]">MENU</DropdownMenuLabel>
                                        <DropdownMenuItem onClick={() => router.push("/profile")}>Profile</DropdownMenuItem>
                                        {/* <DropdownMenuItem>Billing</DropdownMenuItem> */}
                                    </DropdownMenuGroup>
                                    <DropdownMenuSeparator />
                                    {/* <DropdownMenuGroup>
                    <DropdownMenuItem>Team</DropdownMenuItem>
                    <DropdownMenuItem>Subscription</DropdownMenuItem>
                  </DropdownMenuGroup> */}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </span>
                        <button
                            className="text-lg mr-3 text-[--theme-text]"
                            onClick={handleLogout}
                            title="Logout"
                        >
                            <LuLogOut />
                        </button>
                    </>
                )}
                {/* <button className="text-xl bg-[#97BBF84D] rounded-full p-2 border border-[#97bbf8ad]">
              <FaUser color="#97BBF8" />
            </button> */}
            </div>
        </header>
    );
};

export default Header;
