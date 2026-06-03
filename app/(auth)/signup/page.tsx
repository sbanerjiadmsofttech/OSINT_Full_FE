"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { signIn, signOut } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { showToast } from "@/components/customComponents/toast";
import {
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
} from "react-icons/io5";

const SignUp = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const handledSessionErrorRef = useRef(false);
  // const { data: session, status } = getSession();
  const [fullname, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [cnfPassword, setCnfPassword] = useState("");
  const [email, setEmail] = useState("");
  const [passwordToggle, setPasswordToggle] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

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
    "Your previous session expired. You can continue signing up.";

  const validateInputs = () => {
    if (
      !fullname ||
      typeof fullname !== "string" ||
      fullname.trim().length < 1
    ) {
      setError("Please enter your full name (at least 2 characters).");
      return false;
    }
    if (
      !email ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      setError("Please enter a valid email address.");
      return false;
    }
    if (!password || typeof password !== "string" || password.length < 8) {
      setError("Password must be at least 6 characters long.");
      return false;
    } else if (password !== cnfPassword) {
      setError("Passwords do not match.");
      return false;
    }
    setError(""); // Clear any previous errors
    return true;
  };

  const onSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    if (validateInputs()) {
      try {
        // showToast("Signing up...", {
        //   type: "promise",
        //   promiseResult: {
        //     loading: "Signing up...",
        //     success: "Registration successful",
        //     error: "Registration failed",
        //   },
        //   action: async () => {
        //     const response = await fetch("/api/signup", {
        //       method: "POST",
        //       headers: { "Content-Type": "application/json" },
        //       body: JSON.stringify({
        //         name: fullname,
        //         email: email,
        //         password: password,
        //       }),
        //     });
        //     if (!response.ok) {
        //       const errorData = await response.json();
        //       throw new Error(errorData.message || "Registration failed");
        //     }
        //     const userData = await response.json();
        //     const result = await signIn("credentials", {
        //       email: email,
        //       password: password,
        //       redirect: false,
        //     });
        //     if (result?.error) {
        //       throw new Error(result.error || "Login failed");
        //     }
        //     router.push("/search");
        //     return userData;
        //   },
        // });

        const response = await fetch("/api/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: fullname,
            email: email,
            password: password,
          }),
        });
        if (!response.ok) {
          const errorData = await response.json().catch(() => null);
          const backendError =
            errorData?.error || errorData?.message || "Registration failed";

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
          showToast("Registration successful", {
            type: "success",
            icon: (
              <IoCheckmarkCircleOutline className="text-2xl text-green-500" />
            ),
          });
          router.push("/search");
        }
      } catch (error: unknown) {
        setError(
          error instanceof Error
            ? error.message
            : "An error occurred during registration. Please try again."
        );
        showToast(
          error instanceof Error
            ? error.message
            : "An error occurred during registration. Please try again.",
          {
            type: "error",
            icon: (
              <IoCloseCircleOutline className="text-2xl text-red-500 w-8 h-8" />
            ),
          }
        );
      } finally {
        setIsLoading(false);
      }
    } else {
      showToast("Please Enter Valid Details.", {
        type: "error",
        icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
      });
    }
    // setIsLoading(false);
  };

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

  useEffect(() => {
    const authError = searchParams.get("error");

    if (!isSessionError(authError)) return;
    if (handledSessionErrorRef.current) return;

    handledSessionErrorRef.current = true;

    setError(sessionExpiredMessage);

    // Remove ?error=SessionExpired without calling signOut again.
    router.replace("/signup");
  }, [searchParams, router]);

  return (
    <main className="login-bg grid grid-cols-1 lg:grid-cols-6">

      <form
        onSubmit={onSignUp}
        className="col-span-1 lg:col-span-3 login-form grid grid-cols-2 relative no-visible-scrollbar"
      >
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
        <h1 className="heading col-span-2">Sign Up</h1>
        <p className="sub-heading col-span-2">
          Welcome back! Please sign in to continue.
        </p>
        <div className="input-container">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address or username "
          />
        </div>
        <div className="input-container">
          <label htmlFor="fullname">Full Name</label>
          <input
            type="text"
            id="fullname"
            value={fullname}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your fullname"
          />
        </div>
        <div className="input-container relative col-span-2">
          <label htmlFor="password">Password</label>
          <input
            type={passwordToggle ? "text" : "password"}
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
          <div className="password-toggle text-white absolute right-[20px] top-[0] translate-y-[42px] cursor-pointer">
            {passwordToggle ? (
              <FiEye onClick={() => setPasswordToggle(!passwordToggle)} />
            ) : (
              <FiEyeOff onClick={() => setPasswordToggle(!passwordToggle)} />
            )}
          </div>
          <p className="text-[10px] text-[--theme-text-secondary] mt-1 px-2">
            Password must be at least 8 characters long and contain at least two uppercase letters,
            two lowercase letters, and two numbers and two special characters.</p>
        </div>
        <div className="input-container">
          <label htmlFor="password">Confirm Password</label>
          <input
            type="password"
            id="cnfPassword"
            value={cnfPassword}
            onChange={(e) => setCnfPassword(e.target.value)}
            placeholder="Confirm your password"
          />
        </div>
        {error && error.length > 0 && (
          <p className="error-message">&#9733; {"  " + error}</p>
        )}
        {/* <p className="forgot-password">
          Forgot password? <span>Reset</span>
        </p> */}
        <button
          type="submit"
          className="submit-btn disabled:opacity-50 disabled:cursor-progress"
          disabled={isLoading}
        >
          Sign Up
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
          Already have an account? <Link href="/login">Login</Link>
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
};

export default SignUp;
