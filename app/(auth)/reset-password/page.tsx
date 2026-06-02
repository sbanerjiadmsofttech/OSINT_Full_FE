"use client";
import Image from "next/image";
import Link from "next/link";
import React, { Suspense, useState } from "react";
import { IoIosArrowBack, IoMdKey, IoMdMail } from "react-icons/io";
import { GrLinkNext } from "react-icons/gr";
import { MdKey } from "react-icons/md";
// import {
//   InputOTP,
//   InputOTPGroup,
//   InputOTPSlot,
// } from "@/components/ui/input-otp";

import { showToast } from "@/components/customComponents/toast";


import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import { OTPInput, SlotProps } from "input-otp";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { IoCheckmarkCircleOutline, IoCloseCircleOutline } from "react-icons/io5";

function Slot(props: SlotProps) {
  return (
    <div
      className={cn("flex size-14 input-slot-otp", {
        "z-10 input-slot-otp active": props.isActive,
      })}
    >
      {props.char !== null && <div>{props.char}</div>}
    </div>
  );
}

// const showToast = (
//   title: string,
//   description: string,
//   type: string,
//   action?: () => void
// ) => {
//   toast(title, {
//     description: description,
//     duration: 4000,
//     action: {
//       label: "Close",
//       onClick: action ? () => toast.dismiss() : () => {},
//     },
//   });
// };

const ResetPassword = () => {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [cnfPassword, setCnfPassword] = useState("");
  const [viewPassword, setViewPassword] = useState(false);
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const resetPassword = async () => {
    try {
      if (!token) {
        throw new Error("Token is required");
      }
      if (password !== cnfPassword) {
        throw new Error("Passwords do not match");
      }
      if (password.length < 8) {
        throw new Error("Password must be at least 8 characters long");
      }
      const response = await fetch("/api/resetPassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, token }),
      });
      if (!response.ok) {
        const errorData = await response.json();
        // console.log("errorData", errorData);
        throw new Error(errorData.error || "Failed to reset password");
      }
      const data = await response.json();
      if (data.success) {
        showToast(
          "Password reset successfully!",
          {
            type: "success",
            icon: <IoCheckmarkCircleOutline className="text-2xl text-green-500" />,
          }
        );
        router.push("/login");
      } else {
        throw new Error(data.message || "Failed to reset password");
      }
    } catch (error: unknown) {
      // console.log("error", error);
      showToast(
        error instanceof Error ? error.message : "Failed to reset password",
        {
          type: "error",
          icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
        }
      );
    }
  };

  return (
    <main className="verify-email-bg">
      <nav className="flex justify-between items-center">
        <Link
          href="/login"
          className="font-semibold text-[16px] flex items-center gap-2 hover:underline"
        >
          <IoIosArrowBack />
          Back to Login
          {/* <Image src="/logo.svg" alt="logo" width={100} height={100} /> */}
        </Link>
        <Link href="/" className="">
          <Image
            src="/img/k2k-horizon-logo-light.svg"
            alt="logo"
            width={100}
            height={50}
          />
        </Link>
        <Link href="/signup" className="flex items-center gap-1">
          <span className="text-[14px] text-[#DEDEDE]">
            New to K2K Discovery?
          </span>
          <span className="font-semibold text-[16px] hover:underline">
            Sign Up
          </span>
        </Link>
      </nav>
      <div className="verify-email-form">
        <div className="w-14 h-14 bg-[#ffffff1a] rounded-full flex items-center justify-center">
          <MdKey className="text-[#A3A3A3] text-[25px]" />
        </div>
        <h2 className="text-[34px] font-semibold text-white">
          Create new password
        </h2>
        <p className="text-[14px] text-[#A3A3A3] max-w-[80%] text-center">
          Choose a strong password with at least 8 characters, including
          letters, numbers, and symbols.
        </p>

        <div className="input">
          <label htmlFor="password" className="text-[30px]">
            Create new password
          </label>
          <input
            type={viewPassword ? "text" : "password"}
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your new password"
          />
          <div className="password-toggle text-white absolute right-[20px] top-[0] translate-y-[42px] cursor-pointer">
            {viewPassword ? (
              <FiEyeOff onClick={() => setViewPassword(!viewPassword)} />
            ) : (
              <FiEye onClick={() => setViewPassword(!viewPassword)} />
            )}
          </div>
        </div>
        <div className="input">
          <label htmlFor="password" className="text-[30px]">
            Confirm new password
          </label>
          <input
            type="password"
            id="cnfPassword"
            value={cnfPassword}
            onChange={(e) => setCnfPassword(e.target.value)}
            placeholder="Enter your new password"
          />
        </div>

        <div className="flex w-[370px]  gap-2 mt-3">
          <button
            className="w-full bg-[var(--theme-color)] mt-3 text-[#ffffff] font-semibold text-[15px] p-2 flex items-center justify-center rounded-full"
            onClick={resetPassword}
          >
            Reset Password
          </button>
        </div>
      </div>
    </main>
  );
};

const Page = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResetPassword />
    </Suspense>
  );
};

export default Page;
