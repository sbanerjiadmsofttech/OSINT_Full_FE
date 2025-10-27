"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { toast } from "sonner";

const SignUp = () => {
  const router = useRouter();
  // const { data: session, status } = getSession();
  const [fullname, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [cnfPassword, setCnfPassword] = useState("");
  const [email, setEmail] = useState("");
  const [passwordToggle, setPasswordToggle] = useState(false);
  // const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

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

    if (validateInputs()) {
      try {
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
          const errorData = await response.json();
          throw new Error(errorData.message || "Registration failed");
        }

        const userData = await response.json();
        console.log(userData);

        showToast(
          "Registration successful",
          "You have successfully signed up.",
          "success",
          () => {
            // router.push("/dashboard");
          }
        );
        router.push("/dashboard");

        // const result = await signIn("credentials", {
        //   email: email,
        //   isVerified: userData.isVerified,
        //   name: userData.name,
        //   password: password,
        //   redirect: false,
        // });

        // if (result?.error) {
        //   setError("Registration failed. Please try again.");
        // } else {
        //   router.push("/dashboard");
        // }
      } catch (error: unknown) {
        setError(
          error instanceof Error
            ? error.message
            : "An error occurred during registration. Please try again."
        );
      }
    } else {
      showToast(
        "Registration failed!",
        "Please enter all the fields correctly.",
        "error",
        () => {
          // router.push("/dashboard");
        }
      );

      // alert(data.message);
      // setError(
      //   "Passwords do not match. Please verify they are identical and try again."
      // );
    }
  };

  const handleGoogleSignIn = async () => {
    // console.log("handleGoogleSignIn");
    try {
      await signIn("google", { callbackUrl: "/dashboard" });
      showToast(
        "Google sign-in successful",
        "You have successfully signed in with Google.",
        "success",
        () => {
          router.push("/dashboard");
        }
      );
    } catch (error: unknown) {
      setError(
        error instanceof Error
          ? error.message
          : "Google sign-in failed. Please try again."
      );
    }
  };

  return (
    <main className="login-bg">
      <form onSubmit={onSignUp} className="login-form grid grid-cols-2">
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
        <button type="submit" className="submit-btn">
          Sign Up
        </button>
        <div className="divider-line">
          <span>or continue with</span>
        </div>
        <button
          className="google-btn disabled:opacity-50 disabled:cursor-not-allowed"
          type="button"
          // disabled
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
};

export default SignUp;
