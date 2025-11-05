"use client";
import React from "react";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const Dashboard = () => {
  const { data: session } = useSession();

  return <div>test</div>;
};

export default Dashboard;
