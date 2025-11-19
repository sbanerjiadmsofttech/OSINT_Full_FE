"use client";
import React, { useEffect, useState } from "react";
import ClassicLoader from "../loader";
import { FaDownload } from "react-icons/fa";
import { useDashboard } from "./DashboardProvider";

const InfrastructureMapping = () => {
  const [loading, setLoading] = useState(false);
  const { sessionId, data, updateData } = useDashboard();
  const [dashboard, setDashboard] = useState<any>(null);

  useEffect(() => {
    if (data?.infrastructure && sessionId) {
      setDashboard(data?.infrastructure);
    }
  }, [data?.infrastructure]);

  useEffect(() => {
    if (dashboard) {
      setLoading(false);
    }
  }, [dashboard]);
  return (
    <div className="content">
      {loading ? (
        <div className="flex justify-center items-center  py-10 min-h-[calc(100vh-200px)]">
          <ClassicLoader />
        </div>
      ) : (
        <>
          <h1 className="usecase-heading flex justify-between items-center gap-2">
            Threat Actor Infrastructure Mapping
            <button className="text-[#77a9ff] text-[14px] font-medium cursor-pointer mt-2 mr-5 hover:underline text-left flex items-center gap-2">
              <FaDownload />
              Download Report (coming soon)
            </button>
          </h1>
          <p className="usecase-description">
            Map the infrastructure of the threat actor to understand their
            capabilities and weaknesses.
          </p>
        </>
      )}
    </div>
  );
};

export default InfrastructureMapping;
