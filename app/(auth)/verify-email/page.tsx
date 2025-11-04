"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { IoIosArrowBack, IoMdMail } from "react-icons/io";
import { GrLinkNext } from "react-icons/gr";
// import {
//   InputOTP,
//   InputOTPGroup,
//   InputOTPSlot,
// } from "@/components/ui/input-otp";

import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import { OTPInput, SlotProps } from "input-otp";
import { cn } from "@/lib/utils";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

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

const showToast = (
  title: string,
  description: string,
  type: string,
  action?: () => void
) => {
  toast(title, {
    description: description,
    duration: 4000,
    action: {
      label: "Close",
      onClick: action ? () => toast.dismiss() : () => {},
    },
  });
};

const VerifyEmail = () => {
  const [otp, setOtp] = useState("");
  const { data: session, update } = useSession();
  const router = useRouter();

  const handleVerifyEmail = async () => {
    const otpStr = otp.trim();
    if (otpStr.length !== 6) {
      alert("Please enter a 6-digit OTP");
      return;
    } else {
      try {
        const response = await fetch("/api/verify-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: otpStr }),
        });
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Verification failed");
        }
        const data = await response.json();
        if (data?.verified) {
          if (session && session.user) {
            await update({
              user: { ...session.user, isVerified: true },
            });
          }
          showToast(
            "Email verified successfully!",
            "Your email has been verified successfully.",
            "success",
            () => {
              router.push("/search");
            }
          );
        }
      } catch (error) {
        showToast(
          "Error verifying email!",
          "Please try again.",
          "error",
          () => {
            console.error("Error verifying email:", error);
          }
        );
      }
    }
  };

  const handleResendEmail = async () => {
    try {
      const response = await fetch("/api/resendVerificationCode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: session?.user?.email || "" }),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Resending email failed");
      }
      const data = await response.json();
      console.log(data);
      showToast(
        "Email resend successfully!",
        "A new code has been sent to your email.",
        "success"
      );
    } catch (error) {
      showToast("Error resending email!", "Please try again.", "error", () => {
        console.error("Error resending email:", error);
      });
    }
  };

  useEffect(() => {
    if (session && session.user && session.user.isVerified) {
      router.replace("/search");
    }
  }, [session, router]);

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
            src="/icon/k2k-discovery-temp-logo.svg"
            alt="logo"
            width={170}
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
          <IoMdMail className="text-[#A3A3A3] text-[25px]" />
        </div>
        <h2 className="text-[24px] font-semibold text-white">
          Verify Your Email
        </h2>
        <p className="text-[14px] text-[#A3A3A3]">
          We&apos;ve sent a code to{" "}
          <span className="text-[#ffffffd8]">{session?.user?.email}</span>
        </p>
        {/* <InputOTP
          maxLength={6}
          pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
          value={otp}
          onChange={(value: string) => setOtp(value)}
        >
          <InputOTPGroup className="gap-2">
            <InputOTPSlot index={0} className="input-slot-otp" />
            <InputOTPSlot index={1} className="input-slot-otp" />
            <InputOTPSlot index={2} className="input-slot-otp" />
            <InputOTPSlot index={3} className="input-slot-otp" />
            <InputOTPSlot index={4} className="input-slot-otp" />
            <InputOTPSlot index={5} className="input-slot-otp" />
          </InputOTPGroup>
        </InputOTP> */}
        <OTPInput
          containerClassName="flex items-center gap-3 has-[:disabled]:opacity-50 my-2"
          maxLength={6}
          pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
          value={otp}
          onChange={(value: string) => setOtp(value)}
          render={({ slots }) => (
            <div className="flex gap-2">
              {slots.map((slot, idx) => (
                <Slot key={idx} {...slot} />
              ))}
            </div>
          )}
        />
        <p className="text-[14px] text-[#A3A3A3]">
          Didn’t get a code?{" "}
          <span
            className="text-[#97BBF8] cursor-pointer"
            onClick={handleResendEmail}
          >
            Click to resend.
          </span>
        </p>
        <div className="flex w-[370px]  gap-2 mt-3">
          <button className="w-1/2 bg-[#191919] text-white font-semibold text-[15px] p-2 flex items-center justify-center rounded-full border border-[#424242]">
            Logout
          </button>
          <button
            className="w-1/2 bg-[#97BBF8] text-black font-semibold text-[15px] p-2 flex items-center justify-center rounded-full"
            onClick={handleVerifyEmail}
          >
            Verify <GrLinkNext className="text-[16px] ml-3" />
          </button>
        </div>
      </div>
    </main>
  );
};

export default VerifyEmail;
