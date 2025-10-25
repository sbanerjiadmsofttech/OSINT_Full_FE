"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { getSession, signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function SignIn() {
  const { data: session, status } = useSession();
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  console.log("session", session);
  // const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const showToast = (
    title: string,
    description: string,
    type: string,
    action?: () => void
  ) => {
    // toast(title, {
    //   description,
    //   classNames: {
    //     toast: "bg-green-500 text-white",
    //     description: "text-white",
    //     cancelButton: "text-white",
    //   },
    //   duration: 4000,
    //   action: {
    //     label: "Close",
    //     onClick: action
    //       ? () => {
    //           action();
    //           toast.dismiss();
    //         }
    //       : () => toast.dismiss(),
    //   },
    // });
    toast("Custom Styled!", {
      className:
        "bg-green-50 border border-green-200 text-green-800 font-semibold",
    });
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      await signIn("google", { callbackUrl: "" });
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

    showToast(
      "Login successful",
      "You have successfully logged in.",
      "success",
      () => {
        // router.push("/dashboard");
      }
    );
    // try {
    //   if (validateInputs()) {
    //     try {
    //       const response = await fetch("/api/login", {
    //         method: "POST",
    //         headers: { "Content-Type": "application/json" },
    //         body: JSON.stringify({
    //           email: emailId,
    //           password: password,
    //         }),
    //       });
    //       if (!response.ok) {
    //         const errorData = await response.json();
    //         throw new Error(errorData.message || "Login failed");
    //       }
    //       const loginData = await response.json();
    //       console.log(loginData);
    //       showToast(
    //         "Login successful",
    //         "You have successfully logged in.",
    //         "success",
    //         () => {
    //           // router.push("/dashboard");
    //         }
    //       );
    //       const result = await signIn("credentials", {
    //         email: emailId,
    //         isVerified: loginData.isVerified,
    //         name: loginData.name,
    //         password: password,
    //         redirect: false,
    //       });
    //       console.log("result", result);
    //       if (result?.error) {
    //         setError("Login failed. Please try again.");
    //       } else {
    //         router.push("/dashboard");
    //       }
    //     } catch (error: unknown) {
    //       setError(
    //         error instanceof Error
    //           ? error.message
    //           : "An error occurred during registration. Please try again."
    //       );
    //     }
    //   } else {
    //     showToast(
    //       "Login failed!",
    //       "Please enter a valid email address and password.",
    //       "error",
    //       () => {
    //         // router.push("/dashboard");
    //       }
    //     );
    //   }
    // } catch (error: unknown) {
    //   setError(
    //     error instanceof Error
    //       ? error.message
    //       : "An error occurred during login. Please try again."
    //   );
    // } finally {
    //   setIsLoading(false);
    // }
  };

  return (
    <main className="login-bg">
      <form onSubmit={submitLoginDetails} className="login-form">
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
        <p className="forgot-password">
          Forgot password? <Link href="/reset-password">Reset</Link>
        </p>
        <button
          type="submit"
          className="submit-btn"
          // onClick={submitLoginDetails}
        >
          Login
        </button>
        <div className="divider-line">
          <span>or continue with</span>
        </div>
        <button className="google-btn" onClick={handleGoogleSignIn}>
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
      <div className="login-image-bg">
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
