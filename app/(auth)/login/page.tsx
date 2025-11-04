"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function SignIn() {
  // const { data: session, status } = useSession();
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  // console.log("session", session);
  // const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // const showToast = (
  //   title: string,
  //   description: string,
  //   type: string,
  //   action?: () => void
  // ) => {
  //   toast(title, {
  //     description,
  //     classNames: {
  //       toast: "bg-green-500 text-white",
  //       description: "text-white",
  //       cancelButton: "text-white",
  //     },
  //     duration: 4000,
  //     action: {
  //       label: "Close",
  //       onClick: action
  //         ? () => {
  //             action();
  //             toast.dismiss();
  //           }
  //         : () => toast.dismiss(),
  //     },
  //   });
  //   toast("Custom Styled!", {
  //     className:
  //       "bg-green-50 border border-green-200 text-green-800 font-semibold",
  //   });
  // };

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

    try {
      if (validateInputs()) {
        try {
          const result = await signIn("credentials", {
            email: emailId,
            password: password,
            redirect: false,
          });
          // console.log("result", result);

          if (result?.error) {
            setError(result.error || "Invalid credentials. Please try again.");
            toast.error("Login failed", {
              description: result.error,
            });
          } else if (result?.ok) {
            toast.success("Login successful", {
              description: "You have successfully logged in.",
            });
            router.push("/search");
          }
        } catch (error: unknown) {
          const errorMessage =
            error instanceof Error
              ? error.message
              : "An error occurred during registration. Please try again.";
          setError(errorMessage);
          toast.error("Login failed", {
            description: errorMessage,
          });
        }
      }
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "An error occurred during login. Please try again.";
      setError(errorMessage);
      toast.error("Login failed", {
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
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
        <button type="submit" className="submit-btn" disabled={isLoading}>
          {isLoading ? "Logging in..." : "Login"}
        </button>
        <div className="divider-line">
          <span>or continue with</span>
        </div>
        <button
          className="google-btn"
          type="button"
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
