"use client";
import React, { Suspense, useEffect } from "react";

import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import CredentialExposure from "@/components/dashboard/usecases/credential-exposure/CredentialExposure";
import SpoofedDomains from "@/components/dashboard/usecases/spoofed-domains/SpoofedDomains";
import InfrastructureMapping from "@/components/dashboard/usecases/infrastructure/InfrastructureMapping";
import CommonDashboard from "@/components/dashboard/CommonDashboard";
// import History from "@/components/dashboard/History";

const Dashboard = () => {
  const { data: session } = useSession({ required: true });
  const router = useRouter();
  const searchParams = useSearchParams();
  const useCases = searchParams.get("useCases") || "";
  const activePage = searchParams.get("activePage");

  const setActivePage = (page: string) => {
    const params = new URLSearchParams(Array.from(searchParams.entries()));
    params.set("activePage", page);
    router.push(`/dashboard?${params.toString()}`);
  };

  // useEffect(() => {
  //   if (!activePage) {
  //     if (useCases && useCases.length > 0) {
  //       setActivePage(useCases.split(",")[0]);
  //     } else {
  //     }
  //   }
  // }, [useCases, activePage]);

  return (
    <>
      {activePage === "credential_exposure" ? (
        <CredentialExposure />
      ) : activePage === "spoofed_domains" ? (
        <SpoofedDomains />
      ) : activePage === "infrastructure" ? (
        <InfrastructureMapping />
      ) : (
        <CommonDashboard />
      )}
    </>
  );
};

// const Page = () => {
//   return (
//     <Suspense fallback={<div>Dashboard Loading...</div>}>
//       <Dashboard />
//     </Suspense>
//   );
// };
export default Dashboard;
