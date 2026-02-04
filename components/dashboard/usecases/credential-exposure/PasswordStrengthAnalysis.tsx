import React from "react";
import { PasswordStrengthAnalysisPieChart } from "../../charts/PasswordStrengthAnalysisPieChart";

const PasswordStrengthAnalysis = ({ data }: { data: any[] }) => {
  return (
    <div className="p-[24px] dashboard-card col-span-1 lg:col-span-2 xl:col-span-2">
      <h2 className="text-[24px] font-semibold text-[#fff]">
        Breached Password Strength Analysis
      </h2>
      <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
        Analyzing credentials for potential vulnerabilities
      </p>

      <PasswordStrengthAnalysisPieChart data={data} />
    </div>
  );
};

export default PasswordStrengthAnalysis;
