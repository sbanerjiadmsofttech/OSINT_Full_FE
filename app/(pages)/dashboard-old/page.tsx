"use client";

import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Dashboard() {
  const { data: session, status } = useSession({ required: true });
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return; // Still loading
    if (!session) router.push("/login"); // Not authenticated
  }, [session, status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null; // Will redirect
  } else {
    // console.log("session", session);
  }

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                {session.user?.image && (
                  <Image
                    className="h-8 w-8 rounded-full"
                    src={session.user.image || ""}
                    alt="Profile"
                    width={32}
                    height={32}
                  />
                )}
                <span className="text-sm font-medium text-gray-700">
                  {session.user?.name}
                </span>
              </div>
              <button
                onClick={handleSignOut}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 p-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Welcome to your Dashboard!
              </h2>
              <p className="text-gray-600 mb-6">
                This is a protected route. Only authenticated users can access
                this page.
              </p>

              <div className="bg-white shadow rounded-lg p-6 max-w-md mx-auto">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  User Information
                </h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Name:</span>{" "}
                    {session.user?.name}
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Email:</span>{" "}
                    {/* {session.user?.email} */}
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">
                      is verified:
                    </span>{" "}
                    {session.user?.isVerified ? "yes" : "no"}
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">User ID:</span>{" "}
                    {session.user?.id}
                  </div>
                  {session.user?.googleId && (
                    <div>
                      <span className="font-medium text-gray-700">
                        Google ID:
                      </span>{" "}
                      {session.user.googleId}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <div className="mt-0">
          <p className="text-sm text-gray-500">
            TODO: Add your dashboard content here. This could include:
          </p>
          <ul className="text-sm text-gray-500 mt-2 text-left max-w-md mx-auto">
            <li>• User profile management</li>
            <li>• Data visualization</li>
            <li>• Settings and preferences</li>
            <li>• Integration with your external API</li>
          </ul>
        </div> */}
      </div>
    </div>
  );
}
