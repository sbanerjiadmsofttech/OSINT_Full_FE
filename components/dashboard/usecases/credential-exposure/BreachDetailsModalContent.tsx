"use client";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, CheckCircle, Clock, X, XCircle } from "lucide-react";
import React, { useEffect, useState } from "react";
import { AiFillDatabase } from "react-icons/ai";
import { FaFolderClosed } from "react-icons/fa6";
import { GoPasskeyFill } from "react-icons/go";

// const BreachDetailsModalContent = ({
//   breachData,
//   toggleBreachResolved,
// }: {
//   breachData: any;
//   toggleBreachResolved: (breach: any) => void;
// }) => {
//   // if (!breachData || breachData.length === 0) {
//   //   return null;
//   // }
//   const [breach, setBreach] = useState<any>(null);

//   const handleToggleBreachResolved = (breach: any) => {
//     toggleBreachResolved(breach);
//     setBreach({
//       ...breach,
//       resolved: !breach.resolved,
//     });
//   };

//   console.log("breachData", breachData, "breach", breach);

//   if (breach) {
//     return (
//       <div className="relative px-3">
//         <button
//           className="absolute top-0 left-0 rounded-full bg-gray-800/30 p-2 border border-gray-400/30"
//           onClick={() => setBreach(null)}
//         >
//           <ArrowLeft className="h-4 w-4 text-gray-100" />
//         </button>
//         <div className="flex items-center gap-2 px-12">
//           <div>
//             {breach.source_category === "ACCOUNT_LOGIN_SITE" ? (
//               <GoPasskeyFill size={34} className="text-orange-500" />
//             ) : breach.source_category === "DATA_AGGREGATOR" ? (
//               <AiFillDatabase size={34} className="text-orange-500" />
//             ) : breach.source_category === "DATA_BREACH_SITE" ? (
//               <AiFillDatabase size={34} className="text-orange-500" />
//             ) : (
//               <FaFolderClosed size={34} className="text-orange-500" />
//             )}
//           </div>
//           <div>
//             <p className="text-[12px] font-thin text-gray-400">Breach</p>
//             <h4 className="text-lg font-bold text-gray-100">
//               {breach.breach_name}
//             </h4>
//           </div>
//         </div>
//         <div className="mt-4">
//           <label htmlFor="" className="text-[12px] font-thin text-gray-400">
//             Security Recommendation
//           </label>
//           <p className="text-[12px] font-thin text-gray-200">
//             Lorem ipsum dolor sit amet, consectetur adipisicing elit. Unde,
//             sequi laboriosam quos fuga quibusdam minima excepturi pariatur alias
//             animi voluptate possimus deleniti dolores veniam labore et
//             voluptatem, quis impedit nulla.
//           </p>
//         </div>
//         <div className="actions-breach">
//           {/* <button>Change Password on Website</button> */}
//           {breach.password &&
//             breach.password.length > 0 &&
//             breach.source_category === "ACCOUNT_LOGIN_SITE" && (
//               <>
//                 {breach.resolved ? (
//                   <button
//                     className="not-resolved"
//                     onClick={() => handleToggleBreachResolved(breach)}
//                   >
//                     Mark as Not Resolved
//                   </button>
//                 ) : (
//                   <button
//                     className="resolved"
//                     onClick={() => handleToggleBreachResolved(breach)}
//                   >
//                     Mark as Resolved
//                   </button>
//                 )}
//               </>
//             )}
//         </div>
//         <h4 className="text-sm font-normal text-gray-200 mt-4">
//           Breach Information
//         </h4>
//         <label htmlFor="" className="text-[12px] font-thin text-gray-300">
//           Leaked Data
//         </label>
//         <p className="text-[12px] font-thin  flex items-center mt-1">
//           <span className="w-[200px] text-gray-400">Email</span>
//           <span className="text-white">{breach.email}</span>
//         </p>
//         <p className="text-[12px] font-thin  flex items-center mt-1">
//           <span className="w-[200px] text-gray-400">Password</span>
//           <span className="text-white">{breach.password}</span>
//         </p>
//         <p className="text-[12px] font-thin  flex items-center mt-4">
//           <span className="w-[200px] text-gray-400">Breach Date</span>
//           <span>{breach.breach_date || "Unknown"}</span>
//         </p>
//         <h4 className="text-sm font-normal text-gray-200 mt-4">
//           Breach Description
//         </h4>
//         <p className="text-[12px] font-thin text-gray-400 mt-1">
//           {breach.description || "Unknown"}
//         </p>
//       </div>
//     );
//   }
//   return (
//     <div className="px-3">
//       <h2 className="text-sm font-normal text-gray-200">Breach Sources</h2>
//       <p className="text-[12px] text-[#808080] my-1">
//         The following are the sources of the breaches
//       </p>
//       <div className=" grid grid-cols-2 gap-4 mt-4">
//         {breachData.map((breach: any, index: number) => (
//           <div
//             key={index}
//             className="border border-gray-400/30 rounded-lg p-3 hover:bg-gray-800/30 cursor-pointer"
//             onClick={() => setBreach(breach)}
//           >
//             <div className="flex items-center gap-2">
//               {breach.source_category === "ACCOUNT_LOGIN_SITE" ? (
//                 <GoPasskeyFill size={18} className="text-orange-500" />
//               ) : breach.source_category === "DATA_AGGREGATOR" ? (
//                 <AiFillDatabase size={18} className="text-orange-500" />
//               ) : breach.source_category === "DATA_BREACH_SITE" ? (
//                 <AiFillDatabase size={18} className="text-orange-500" />
//               ) : (
//                 <FaFolderClosed size={18} className="text-orange-500" />
//               )}
//               <p className="text-sm font-thin text-gray-100">
//                 {breach.breach_name}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

const BreachDetailsModalContent = ({
  breachData,
  toggleBreachResolved,
}: {
  breachData: any;
  toggleBreachResolved: (breach: any, value: string) => void;
}) => {
  // if (!breachData || breachData.length === 0) {
  //   return null;
  // }
  const [breach, setBreach] = useState<any>(null);

  if (breachData) {
    return (
      <div className="relative px-3">
        <button
          className="absolute top-0 left-0 rounded-full bg-[--theme-card-bg] p-2 border border-[--theme-text-label]"
          onClick={() => setBreach(null)}
        >
          <ArrowLeft className="h-4 w-4 text-[--theme-text]" />
        </button>
        <div className="flex items-center gap-2 px-12">
          <div>
            {breachData.source_category === "ACCOUNT_LOGIN_SITE" ? (
              <GoPasskeyFill size={34} className="text-orange-500" />
            ) : breachData.source_category === "DATA_AGGREGATOR" ? (
              <AiFillDatabase size={34} className="text-orange-500" />
            ) : breachData.source_category === "DATA_BREACH_SITE" ? (
              <AiFillDatabase size={34} className="text-orange-500" />
            ) : (
              <FaFolderClosed size={34} className="text-orange-500" />
            )}
          </div>
          <div>
            <p className="text-[14px] font-thin text-[--theme-text-secondary]">Breach</p>
            <h4 className="text-lg font-bold text-[--theme-text]">
              {breachData.breach_name}
            </h4>
          </div>
        </div>
        <div className="mt-4">
          <label htmlFor="" className="text-[14px] font-normal text-[--theme-text-secondary]">
            Security Recommendation
          </label>
          <p className="text-[14px] font-normal text-[--theme-text]">
            {!breachData.password || breachData.password.length === 0
              ? "Your password was not found in this breach, but your personal data (email, name, etc.) was exposed. You are now at higher risk for targeted phishing attacks. Be vigilant with suspicious emails and ensure Multi-Factor Authentication (MFA) is enabled."
              : breachData.source_category === "DATA_AGGREGATOR"
                ? "A password associated with this email was found in a public database. Attackers use these lists to break into other accounts via 'Credential Stuffing.' If you recognize this password, stop using it immediately on all services."
                : breachData.source_category === "ACCOUNT_LOGIN_SITE"
                  ? `Your specific password for ${breachData.breach_name} has been exposed. If you still use this password on ${breachData.breach_name} or have reused it on other websites, change it immediately to prevent unauthorized account access.`
                  : ""}
          </p>
        </div>
        <div className="flex flex-col my-2 gap-1">
          <label htmlFor="" className="text-[14px] font-normal text-[--theme-text-secondary]">
            Action
          </label>
          {/* <button>Change Password on Website</button> */}
          {/* {breachData.password &&
            breachData.password.length > 0 &&
            breachData.source_category === "ACCOUNT_LOGIN_SITE" ? ( */}
          <>
            <Select
              value={breachData.resolved_status === 0 ? "unresolved" : breachData.resolved_status === 1 ? "resolved" : "risk_accepted"}
              onValueChange={(value) => toggleBreachResolved(breachData, value)}
            >
              <SelectTrigger
                className={`w-[180px] border border-[--table-border] rounded-full text-[--theme-text] ${breachData.resolved_status === 1 ? "text-green-500" : breachData.resolved_status === 0 ? "text-[--theme-text-secondary]" : "text-[--theme-text-secondary]"
                  }`}
              >
                <SelectValue placeholder="Select Status" />
              </SelectTrigger>
              <SelectContent className="bg-[--theme-card-bg] text-[--theme-text-secondary] rounded-2xl border-[--table-border]">
                <SelectGroup>
                  <SelectItem value="resolved" className="text-green-500">
                    <span className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Resolved
                    </span>
                  </SelectItem>
                  <SelectItem value="unresolved" className="text-[--theme-text-secondary]">
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-yellow-500" />
                      Unresolved
                    </span>
                  </SelectItem>
                  <SelectItem value="risk_accepted" className="text-[--theme-text-secondary]">
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-[--theme-text-secondary]" />
                      Risk Accepted
                    </span>
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            {/* {breachData.resolved ? (
                <button
                  className="not-resolved"
                  onClick={() => toggleBreachResolved(breachData)}
                >
                  Mark as Not Resolved
                </button>
              ) : (
                <button
                  className="resolved"
                  onClick={() => toggleBreachResolved(breachData)}
                >
                  Mark as Resolved
                </button>
              )} */}
          </>
          {/* // ) : (
          //   <span className="text-[12px] font-thin text-gray-400">
          //     Action Not Available
          //   </span>
          // )} */}
        </div>
        <h4 className="text-[16px] font-normal text-[--theme-text-secondary] mt-4">
          Breach Information
        </h4>
        <label htmlFor="" className="text-[14px] font-normal text-[--theme-text-secondary]">
          Leaked Data
        </label>
        <p className="text-[14px]  flex items-center mt-1">
          <span className="w-[200px] font-normal text-[--theme-text-secondary]">Email</span>
          <span className="text-[--theme-text] front-bold">{breachData.email}</span>
        </p>
        <p className="text-[14px]  flex items-center mt-1">
          <span className="w-[200px] font-normal text-[--theme-text-secondary]">Password</span>
          <span className="text-[--theme-text] front-bold">{breachData.password}</span>
        </p>
        <p className="text-[14px]  flex items-center mt-4">
          <span className="w-[200px] font-normal text-[--theme-text-secondary]">Breach Date</span>
          <span className="text-[--theme-text] front-bold">{breachData.breach_date || "Unknown"}</span>
        </p>
        <h4 className="text-md font-normal text-[--theme-text] mt-4">
          Breach Description
        </h4>
        <p
          className="text-[16px] font-normal text-[--theme-text-secondary] mt-1 breach-details-description"
          dangerouslySetInnerHTML={{
            __html: breachData.description || "Unknown",
          }}
        >
          {/* {breachData.description || "Unknown"} */}
        </p>
      </div>
    );
  }
  return null;
};

export default BreachDetailsModalContent;
