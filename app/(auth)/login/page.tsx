"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState, useRef } from "react";
import { signOut, useSession, signIn } from "next-auth/react";

import { useRouter, useSearchParams } from "next/navigation";
import { showToast } from "@/components/customComponents/toast";
import {
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
} from "react-icons/io5";

export default function SignIn() {
  const { data: session, status } = useSession();

  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const handledSessionErrorRef = useRef(false);
  // const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const callbackUrl = "/search";

  const isSessionError = (message?: string | null) => {
    if (!message) return false;

    return (
      message === "SessionRequired" ||
      message === "SessionExpired" ||
      message === "RefreshAccessTokenError" ||
      message.includes("SessionRequired") ||
      message.includes("SessionExpired") ||
      message.includes("RefreshAccessTokenError")
    );
  };

  const sessionExpiredMessage =
    "Your previous session expired. Please log in again.";

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      await signIn("google", { callbackUrl: "/search" });
    } catch (error: unknown) {
      setError(
        error instanceof Error
          ? error.message
          : "Google sign-in failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const validateInputs = () => {
    if (
      !emailId ||
      typeof emailId !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailId)
    ) {
      setError("Please enter a valid email address.");
      return false;
    }
    if (!password || typeof password !== "string") {
      setError("Please enter your password.");
      return false;
    }
    setError(""); // Clear any previous errors
    return true;
  };

  const submitLoginDetails = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const authError = searchParams.get("error");

    if (isSessionError(authError)) {
      await signOut({ redirect: false });
      router.replace("/login");
    }

    try {
      if (validateInputs()) {
        try {
          const response = await fetch("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: emailId,
              password: password,
            }),
          });
          if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            const backendError =
              errorData?.error || errorData?.message || "Login failed";

            if (isSessionError(String(backendError))) {
              await signOut({ redirect: false });
              throw new Error(sessionExpiredMessage);
            }

            throw new Error(backendError);
          }
          const userData = await response.json();
          // console.log("userData", userData);

          const result = await signIn("credentials", {
            name: userData.name,
            isVerified: userData.isVerified,
            userType: userData.userType,
            redirect: false,
          });
          // console.log("result from next-auth", result);

          if (result?.error) {
            const message = isSessionError(result.error)
              ? sessionExpiredMessage
              : result.error || "Invalid credentials. Please try again.";

            if (isSessionError(result.error)) {
              await signOut({ redirect: false });
            }

            setError(message);

            showToast(`Login failed: ${message}`, {
              type: "error",
              icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
            });

            return;
          } else if (result?.ok) {
            showToast("Login successful", {
              type: "success",
              icon: (
                <IoCheckmarkCircleOutline className="text-2xl text-green-500" />
              ),
            });
            router.push("/search");
          }
        } catch (error: unknown) {
          const errorMessage =
            error instanceof Error
              ? error.message
              : "An error occurred during registration. Please try again.";
          setError(errorMessage);
          showToast(`Login failed: ${errorMessage}`, {
            type: "error",
            icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
          });
        }
      }
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "An error occurred during login. Please try again.";
      setError(errorMessage);
      showToast(`Login failed: ${errorMessage}`, {
        type: "error",
        icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const authError = searchParams.get("error");

    if (!isSessionError(authError)) return;
    if (handledSessionErrorRef.current) return;

    handledSessionErrorRef.current = true;

    setError(sessionExpiredMessage);

    // Remove ?error=SessionExpired without calling signOut again.
    router.replace("/login");
  }, [searchParams, router]);

  useEffect(() => {
    if (status !== "authenticated") return;

    if ((session as any)?.error === "SessionExpired") {
      setError(sessionExpiredMessage);
      return;
    }

    if (session?.user?.email) {
      router.replace(callbackUrl);
    }
  }, [status, session, callbackUrl, router]);



  return (
    <main className="login-bg grid grid-cols-1 lg:grid-cols-6">

      <form onSubmit={submitLoginDetails} className="col-span-1 lg:col-span-3 login-form relative no-visible-scrollbar">
        <Link href="/" className="absolute top-5 left-5">
          <Image
            src="/img/k2k-horizon-logo-light.svg"
            alt="Login Image"
            width={100}
            height={40}
            className="logo-k2k"
            priority
          />
        </Link>
        <h1 className="heading">Login</h1>
        <p className="sub-heading">Welcome back! Please sign in to continue.</p>
        <div className="input-container">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={emailId}
            onChange={(e) => setEmailId(e.target.value)}
            placeholder="Enter your email address or username "
          />
        </div>
        <div className="input-container">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
        </div>
        {error && (
          <div
            className="error-message"
            style={{ color: "red", fontSize: "14px", marginBottom: "10px" }}
          >
            {error}
          </div>
        )}
        <p className="forgot-password">
          Forgot password?{" "}
          <Link href="/forgot-password" className=" hover:underline">
            Reset
          </Link>
        </p>
        <button
          type="submit"
          className="submit-btn disabled:opacity-50 disabled:cursor-progress"
          disabled={isLoading}
        >
          {isLoading ? "Logging in..." : "Login"}
        </button>
        <div className="divider-line">
          <span>or continue with</span>
        </div>
        <button
          className="google-btn disabled:opacity-50 disabled:cursor-not-allowed"
          type="button"
          disabled={isLoading}
          onClick={handleGoogleSignIn}
        >
          <Image
            src="/icon/google-icon.svg"
            alt="Google"
            width={20}
            height={20}
          />
          <span>Continue with Google</span>
        </button>
        <p className="signup-link">
          Don&apos;t have an account? <Link href="/signup">Sign Up</Link>
        </p>
      </form>
      <div className="login-image-bg hidden lg:block col-span-3">
        {/* <Image
        src="/backgrounds/login-dashboard-preview.png"
        alt="Login Image"
        className="overlay-image"
        width={1314}
        height={1024}
        // sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      /> */}
      </div>
    </main>
  );
}
