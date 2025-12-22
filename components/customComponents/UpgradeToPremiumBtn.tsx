"use client";
import { cn } from "@/lib/utils";
import React from "react";
import { FaCrown } from "react-icons/fa";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const UpgradeToPremiumBtn = ({ className }: { className: string }) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button className={cn("upgrade-to-premium-button", className)}>
          <FaCrown />
          Upgrade to Premium
        </button>
      </TooltipTrigger>
      <TooltipContent
        side="bottom"
        className="bg-[#0d0e0f79] backdrop-blur-sm border border-[#afc7e43d] rounded-md p-3 w-[230px]"
      >
        <div className="flex flex-col ">
          {/* <h3 className="text-base font-bold">Upgrade to Premium</h3> */}
          <p className="text-[12px] text-[#afc7e4]">
            Upgrade to Premium to get access to all features.
          </p>
        </div>
      </TooltipContent>
    </Tooltip>
  );
};

export default UpgradeToPremiumBtn;
