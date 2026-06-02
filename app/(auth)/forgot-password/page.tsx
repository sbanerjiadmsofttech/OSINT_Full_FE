"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { IoIosArrowBack, IoMdKey, IoMdMail } from "react-icons/io";
import { GrLinkNext } from "react-icons/gr";
import { MdKey } from "react-icons/md";
import { showToast } from "@/components/customComponents/toast";

// import {
//   InputOTP,
//   InputOTPGroup,
//   InputOTPSlot,
// } from "@/components/ui/input-otp";

import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import { OTPInput, SlotProps } from "input-otp";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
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
//       onClick: action ? () => toast.dismiss() : () => { },
//     },
//   });
// };

const ForgotPassword = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const sendResetEmail = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/forgotPassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to send reset email");
      }
      const data = await response.json();
      showToast(
        "Reset email sent successfully!", {
        type: "success",
        icon: <IoCheckmarkCircleOutline className="text-2xl text-green-500" />,
      }
      );
      // router.push("/reset-password");

    } catch (error: unknown) {
      showToast("Failed to send reset email", {
        type: "error",
        icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
      });
    } finally {
      setIsLoading(false);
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
          Forgot password?
        </h2>
        <p className="text-[14px] text-[#A3A3A3] max-w-[80%] text-center">
          No worries, we’ll send you reset instructions.
        </p>

        <div className="input">
          {/* <label htmlFor="password" className="text-[30px]">
            Email
          </label> */}
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address or username "
          />
        </div>

        <div className="flex w-[370px]  gap-2 mt-3">
          <button
            className="w-full bg-[var(--theme-color)] mt-3 text-[#ffffff] font-semibold text-[15px] p-2 flex items-center justify-center rounded-full"
            onClick={sendResetEmail}
          >
            Submit
          </button>
        </div>
      </div>
    </main>
  );
};

export default ForgotPassword;
