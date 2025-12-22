"use client";
import React from "react";
import { IoMdMoon } from "react-icons/io";
import { FaBell } from "react-icons/fa";
import { signOut, useSession } from "next-auth/react";
import { LuLogOut } from "react-icons/lu";
import { useRouter, useSearchParams } from "next/navigation";
import { TbHomeSearch } from "react-icons/tb";
import UpgradeToPremiumBtn from "@/components/customComponents/UpgradeToPremiumBtn";
import { useDashboard } from "../DashboardProvider";

const Header = ({ view }: { view: string | null }) => {
  const { data: session } = useSession({ required: true });
  const { data } = useDashboard();
  const router = useRouter();
  const searchParams = useSearchParams();
  const activePage = searchParams.get("activePage") || "";
  const handleLogout = async () => {
    await signOut({ callbackUrl: "/login" });
  };

  if (view !== "common" && !activePage) {
    return null;
  }
  // console.log("userType", data.userType);

  return (
    <header className="header flex justify-between items-center">
      {/* <button
        className="text-base text-white border border-[#ffffff23] rounded-lg p-2 px-3 ml-24 flex items-center"
        onClick={() => router.push("/search")}
      >
        <TbHomeSearch className="w-4 h-4 mr-2" />
        Home
      </button> */}
      <h1></h1>
      <div className="flex items-center gap-4 px-5">
        {/* <button>Dark Mode</button> */}
        {data.userType === 0 ? (
          <UpgradeToPremiumBtn className="text-[14px]" />
        ) : null}
        <button className="text-xl text-[#A3A3A3] rounded-full p-2 border border-[#424242] bg-[#1D1F20]">
          <IoMdMoon />
        </button>
        {/* <button className="text-xl text-[#A3A3A3] rounded-full p-2 border border-[#424242] bg-[#1D1F20]">
          <FaBell />
        </button> */}
        {session && session.user?.name && (
          <>
            <span className="text-lg pointer-events-none">
              {session.user?.name}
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
        {/* <button className="text-xl bg-[#97BBF84D] rounded-full p-2 border border-[#97bbf8ad]">
              <FaUser color="#97BBF8" />
            </button> */}
      </div>
    </header>
  );
};

export default Header;
