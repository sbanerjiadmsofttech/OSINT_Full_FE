import React from "react";
import { useDashboard } from "./DashboardProvider";
import { IoIosBulb } from "react-icons/io";

import GeographicDistribution from "./GeographicDistribution";
import dashboardData from "./data.json";
import MittreAttack from "./MittreAttack";
import CExRecommendations from "./CExRecommendations";

const CredentialExposure = () => {
  const { data, updateData } = useDashboard();
  console.log(data);

  return (
    <div className="content">
      <h1 className="usecase-heading">Credential Exposure & Identity Leaks</h1>
      <p className="usecase-description">
        Identify and mitigate risks related to leaked credentials and exposed
        user accounts.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
        <div className="kpi-card">
          <div className="symbol">
            <IoIosBulb size={24} className="text-[#77a9ff]" />
          </div>
          <h5 className="value">90</h5>
          <p className="title">Total Exposures</p>
          <p className="description">
            Total number of exposures found for the domain
          </p>
          <div className="flex items-center gap-2 tags mt-2">
            <span className="p-1 px-3 bg-[#77a9ff1a] border border-[#77a9ff] rounded-full">
              Info
            </span>
          </div>
        </div>
      </div>
      {/* Sections start */}

      {/* Overview Section start */}

      {/* Overview Section end */}

      {/* Detailed Accounts Section start */}

      {/* Detailed Accounts Section end */}

      {/* Breach Sources Section start */}

      {/* Breach Sources Section end */}

      {/* Geographic Distribution Section start */}
      <div className="mt-10"></div>
      <GeographicDistribution
        geographicData={dashboardData.data.geographicDistribution?.data}
      />

      {/* Geographic Distribution Section end */}

      {/* Mitre Att&ck Section start */}
      <div className="mt-10"></div>
      <MittreAttack mitreAttackData={dashboardData.data.mitreAttack} />
      {/* Mitre Att&ck Section end */}

      {/* Recommendations Section start */}
      <div className="mt-10"></div>
      <CExRecommendations
        recommendations={dashboardData?.data?.reccomendations}
        handleRecommendationClick={() => {}}
      />

      {/* Recommendations Section end */}
    </div>
  );
};

export default CredentialExposure;
