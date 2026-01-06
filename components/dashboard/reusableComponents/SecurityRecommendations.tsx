"use client";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../../customComponents/card";
import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { capitalizeFirstLetter } from "@/lib/utils";
import { RiskBadge } from "../../customComponents/riskbadges";
import { useSearchParams } from "next/navigation";
import { Toaster } from "../../ui/sonner";
import { toast } from "sonner";
import { Progress } from "../../ui/progress";
import Image from "next/image";
import UpgradeToPremiumBtn from "@/components/customComponents/UpgradeToPremiumBtn";
import { CircleCheck, Clock, Loader } from "lucide-react";

// TypeScript interfaces for recommendation data
interface Recommendation {
  recommendationId: number;
  name: string;
  type: "Considerations" | "Short-term Initiatives" | "Strategic Initiatives";
  description: string;
  status: "PLANNED" | "IN_PROGRESS" | "COMPLETED";
  kpiCardIdTags?: string[];
}

const SecurityRecommendations = ({
  view,
  kpiId,
  userType,
}: {
  view?: "kpi" | "detailed" | undefined;
  kpiId?: string | undefined;
  userType?: number | undefined;
}) => {
  // if (!recommendations) return null;

  const searchParams = useSearchParams();
  const sessionId = searchParams.get("sessionId") || "";
  const useCases = searchParams.get("useCases") || "";
  const activePage = searchParams.get("activePage") || "";

  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  const [allConsiderations, setAllConsiderations] = useState<Recommendation[]>(
    []
  );
  const [allShortTermInitiatives, setAllShortTermInitiatives] = useState<
    Recommendation[]
  >([]);
  const [allStrategicInitiatives, setAllStrategicInitiatives] = useState<
    Recommendation[]
  >([]);

  const changeRecommendationStatus = (
    type: string,
    index: number,
    value: string,
    recommendationId: number
  ) => {
    const newStatus = value.toUpperCase() as Recommendation["status"];

    handleStatusChange(type, index, value, recommendationId);

    // if (type === "considerations") {
    //   setAllConsiderations(
    //     allConsiderations.map((c, i) =>
    //       i === index ? { ...c, status: newStatus } : c
    //     )
    //   );
    // }
    // if (type === "shortTermInitiatives") {
    //   setAllShortTermInitiatives(
    //     allShortTermInitiatives.map((c, i) =>
    //       i === index ? { ...c, status: newStatus } : c
    //     )
    //   );
    // }
    // if (type === "strategicInitiatives") {
    //   setAllStrategicInitiatives(
    //     allStrategicInitiatives.map((c, i) =>
    //       i === index ? { ...c, status: newStatus } : c
    //     )
    //   );
    // }
  };

  // Filter recommendations by type when data is fetched
  useEffect(() => {
    if (recommendations && Array.isArray(recommendations)) {
      let considerations = [];
      let shortTerm = [];
      let strategic = [];
      if (kpiId && kpiId.length > 0) {
        considerations = recommendations.filter(
          (rec) =>
            rec.type === "Considerations" && rec.kpiCardIdTags?.includes(kpiId)
        );
        shortTerm = recommendations.filter(
          (rec) =>
            rec.type === "Short-term Initiatives" &&
            rec.kpiCardIdTags?.includes(kpiId)
        );
        strategic = recommendations.filter(
          (rec) =>
            rec.type === "Strategic Initiatives" &&
            rec.kpiCardIdTags?.includes(kpiId)
        );
      } else {
        considerations = recommendations.filter(
          (rec) => rec.type === "Considerations"
        );
        shortTerm = recommendations.filter(
          (rec) => rec.type === "Short-term Initiatives"
        );
        strategic = recommendations.filter(
          (rec) => rec.type === "Strategic Initiatives"
        );
      }

      setAllConsiderations(considerations);
      setAllShortTermInitiatives(shortTerm);
      setAllStrategicInitiatives(strategic);
    }
  }, [recommendations, kpiId]);

  useEffect(() => {
    if (userType === 0) {
      return;
    }
    fetchRecommendations();
  }, [userType]);

  const fetchRecommendations = async () => {
    try {
      const response = await fetch("/api/fetchRecommendation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId: sessionId,
          useCase: activePage,
        }),
      });
      const data = await response.json();
      if (response.ok) {
        setRecommendations(data);
      } else {
        console.error("Recc ERROR", data.error);
      }
    } catch (error) {
      console.error("Recc ERROR", error);
    }
  };

  const handleStatusChange = async (
    type: string,
    index: number,
    value: string,
    recommendationId: number
  ) => {
    const newStatus = value.toUpperCase() as Recommendation["status"];
    const response = await fetch("/api/updateRecommendationStatus", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sessionId: sessionId,
        useCase: activePage,
        recommendationId: recommendationId,
        status: newStatus,
      }),
    });
    const data = await response.json();

    if (response.ok) {
      fetchRecommendations();
      toast.success("Status updated successfully");
    } else {
      toast.error("Failed to update status");
    }
  };

  if (userType === 0) {
    return (
      <Card className="">
        <CardHeader>
          <CardTitle className=" text-2xl font-semibold">
            Security Recommendations
          </CardTitle>
          <p className=" text-[--Gray400] font-normal pb-5">
            {activePage === "credential_exposure"
              ? "Based on credential exposure analysis, consider implementing these security measures."
              : activePage === "spoofed_domains"
              ? "Based on spoofed domains analysis, consider implementing these security measures."
              : activePage === "infrastructure"
              ? "Based on infrastructure analysis, consider implementing these security measures."
              : ""}
          </p>
          <div className="w-full relative">
            <Image
              src="/backgrounds/recommendations_placeholder.png"
              alt="Security Recommendations"
              width={1200}
              height={1000}
              className=" object-cover blur-md"
            />
            <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center gap-4">
              <h2 className="text-[20px] font-semibold text-[#ffffffb7] text-center">
                Available in Premium Plan
              </h2>
              <UpgradeToPremiumBtn className="text-[14px]" />
            </div>
          </div>
        </CardHeader>
        <CardContent></CardContent>
      </Card>
    );
  }

  if (!recommendations || recommendations.length === 0) return null;

  return (
    <>
      {view === "kpi" ? (
        <>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-8 ">
                <h4 className="font-medium text-xl  flex items-center gap-2">
                  Considerations
                </h4>
                <div className="flex items-end flex-col gap-2 w-[300px] mb-2">
                  <span className="text-sm text-[--theme-color]">
                    {allConsiderations.length > 0
                      ? (
                          (allConsiderations.filter(
                            (rec: any) => rec.status === "COMPLETED"
                          ).length /
                            allConsiderations.length) *
                          100
                        ).toFixed(0)
                      : 0}
                    %
                  </span>
                  <Progress
                    gradient={"var(--theme-gradient)"}
                    value={
                      allConsiderations.length > 0
                        ? (allConsiderations.filter(
                            (rec: any) => rec.status === "COMPLETED"
                          ).length /
                            allConsiderations.length) *
                          100
                        : 0
                    }
                    className="h-2 w-full "
                  />
                </div>
              </div>
              <div className="flex gap-2">
                {allConsiderations.map((rec: any, index: any) => (
                  <div
                    key={index}
                    className={`p-6 py-5 flex-1 flex flex-col gap-2 justify-between rounded-lg  border border-[var(--table-border)] bg-[var(--theme-card-bg)]`}
                  >
                    <h5 className="font-normal text-[16px] leading-6">
                      {rec.name}
                    </h5>
                    <p className="text-[12px] font-normal text-[--Neutral400]">
                      {rec.description}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-auto">
                      {/* <RiskBadge
                    variant={
                      rec?.priority?.toLowerCase() === "critical"
                        ? "destructive"
                        : rec?.priority?.toLowerCase() === "medium"
                        ? "secondary"
                        : rec?.priority?.toLowerCase() === "high"
                        ? "destructive"
                        : "outline"
                    }
                    className="text-xs rounded-full px-3 "
                  >
                    {capitalizeFirstLetter(rec?.priority)}
                  </RiskBadge> */}
                      <Select
                        value={rec?.status?.toLowerCase() || "planned"}
                        onValueChange={(value) =>
                          changeRecommendationStatus(
                            "shortTermInitiatives",
                            index,
                            value,
                            rec?.recommendationId
                          )
                        }
                      >
                        <SelectTrigger
                          className={`w-[180px] border border-[var(--table-border)] rounded-full text-white/90 ${
                            rec?.status?.toLowerCase() === "started"
                              ? "text-amber-500 bg-amber-500/10"
                              : rec?.status?.toLowerCase() === "completed"
                              ? "text-green-500 bg-green-500/10"
                              : "bg-[#3D74FF]/10"
                          }`}
                        >
                          <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent className="bg-[--Neutral900] text-[--Neutral400] rounded-2xl border-Gray600">
                          <SelectGroup>
                            <SelectItem
                              value="planned"
                              className="text-white/90"
                            >
                              <span className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                <span>Planned</span>
                              </span>
                            </SelectItem>
                            <SelectItem
                              value="started"
                              className="text-amber-500"
                            >
                              <span className="flex items-center gap-2">
                                <Loader className="w-4 h-4" />
                                <span>Started</span>
                              </span>
                            </SelectItem>
                            <SelectItem
                              value="completed"
                              className="text-green-500"
                            >
                              <span className="flex items-center gap-2">
                                <CircleCheck className="w-4 h-4" />
                                <span>Completed</span>
                              </span>
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between gap-8 mb-2">
                <h4 className="font-medium text-xl ">
                  Short-term Initiatives{" "}
                </h4>
                <div className="flex items-end flex-col gap-2 w-[300px] mb-2">
                  <span className="text-sm text-[--theme-color]">
                    {allShortTermInitiatives.length > 0
                      ? (
                          (allShortTermInitiatives.filter(
                            (rec: any) => rec.status === "COMPLETED"
                          ).length /
                            allShortTermInitiatives.length) *
                          100
                        ).toFixed(0)
                      : 0}
                    %
                  </span>
                  <Progress
                    gradient={"var(--theme-gradient)"}
                    value={
                      allShortTermInitiatives.length > 0
                        ? (allShortTermInitiatives.filter(
                            (rec: any) => rec.status === "COMPLETED"
                          ).length /
                            allShortTermInitiatives.length) *
                          100
                        : 0
                    }
                    className="h-2 w-full "
                  />
                </div>
              </div>
              <div className="flex gap-2  ">
                {allShortTermInitiatives.map((rec: any, index: any) => (
                  <div
                    key={index}
                    className={`p-6 py-5 flex-1 flex flex-col gap-2 justify-between rounded-lg  border border-[var(--table-border)] bg-[var(--theme-card-bg)]`}
                  >
                    <h5 className="font-normal text-[16px] leading-6">
                      {rec.name}
                    </h5>
                    <p className="text-[12px] font-normal text-[--Neutral400]">
                      {rec.description}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-auto">
                      {/* <RiskBadge
                      variant={
                        rec?.priority?.toLowerCase() === "critical"
                          ? "destructive"
                          : rec?.priority?.toLowerCase() === "medium"
                          ? "secondary"
                          : rec?.priority?.toLowerCase() === "high"
                          ? "destructive"
                          : "outline"
                      }
                      className="text-xs rounded-full px-3 "
                    >
                      {capitalizeFirstLetter(rec?.priority)}
                    </RiskBadge> */}
                      <Select
                        value={rec?.status?.toLowerCase() || "planned"}
                        onValueChange={(value) =>
                          changeRecommendationStatus(
                            "shortTermInitiatives",
                            index,
                            value,
                            rec?.recommendationId
                          )
                        }
                      >
                        <SelectTrigger
                          className={`w-[180px] border border-[var(--table-border)] rounded-full text-white/90 ${
                            rec?.status?.toLowerCase() === "started"
                              ? "text-amber-500 bg-amber-500/10"
                              : rec?.status?.toLowerCase() === "completed"
                              ? "text-green-500 bg-green-500/10"
                              : "bg-[#3D74FF]/10"
                          }`}
                        >
                          <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent className="bg-[--Neutral900] text-[--Neutral400] rounded-2xl border-Gray600">
                          <SelectGroup>
                            <SelectItem
                              value="planned"
                              className="text-white/90"
                            >
                              <span className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                <span>Planned</span>
                              </span>
                            </SelectItem>
                            <SelectItem
                              value="started"
                              className="text-amber-500"
                            >
                              <span className="flex items-center gap-2">
                                <Loader className="w-4 h-4" />
                                <span>Started</span>
                              </span>
                            </SelectItem>
                            <SelectItem
                              value="completed"
                              className="text-green-500"
                            >
                              <span className="flex items-center gap-2">
                                <CircleCheck className="w-4 h-4" />
                                <span>Completed</span>
                              </span>
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between gap-8 mb-2">
                <h4 className="font-medium text-xl  ">Strategic Initiatives</h4>
                <div className="flex items-end flex-col gap-2 w-[300px] mb-2">
                  <span className="text-sm text-[--theme-color]">
                    {allStrategicInitiatives.length > 0
                      ? (
                          (allStrategicInitiatives.filter(
                            (rec: any) => rec.status === "COMPLETED"
                          ).length /
                            allStrategicInitiatives.length) *
                          100
                        ).toFixed(0)
                      : 0}
                    %
                  </span>
                  <Progress
                    gradient={"var(--theme-gradient)"}
                    value={
                      allStrategicInitiatives.length > 0
                        ? (allStrategicInitiatives.filter(
                            (rec: any) => rec.status === "COMPLETED"
                          ).length /
                            allStrategicInitiatives.length) *
                          100
                        : 0
                    }
                    className="h-2 w-full "
                  />
                </div>
              </div>
              <div className="flex gap-2">
                {allStrategicInitiatives.map((rec: any, index: any) => (
                  <div
                    key={index}
                    className={`p-6 py-5 flex-1 flex flex-col gap-2 justify-between rounded-lg  border border-[var(--table-border)] bg-[var(--theme-card-bg)]`}
                  >
                    <h5 className="font-normal text-[16px] leading-6">
                      {rec.name}
                    </h5>
                    <p className="text-[12px] font-normal text-[--Neutral400]">
                      {rec.description}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-auto">
                      {/* <RiskBadge
                    variant={
                      rec?.priority?.toLowerCase() === "critical"
                        ? "destructive"
                        : rec?.priority?.toLowerCase() === "medium"
                        ? "secondary"
                        : rec?.priority?.toLowerCase() === "high"
                        ? "destructive"
                        : "outline"
                    }
                    className="text-xs rounded-full px-3 "
                  >
                    {capitalizeFirstLetter(rec?.priority)}
                  </RiskBadge> */}
                      <Select
                        value={rec?.status?.toLowerCase() || "planned"}
                        onValueChange={(value) =>
                          changeRecommendationStatus(
                            "shortTermInitiatives",
                            index,
                            value,
                            rec?.recommendationId
                          )
                        }
                      >
                        <SelectTrigger
                          className={`w-[180px] border border-[var(--table-border)] rounded-full text-white/90 ${
                            rec?.status?.toLowerCase() === "started"
                              ? "text-amber-500 bg-amber-500/10"
                              : rec?.status?.toLowerCase() === "completed"
                              ? "text-green-500 bg-green-500/10"
                              : "bg-[#3D74FF]/10"
                          }`}
                        >
                          <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent className="bg-[--Neutral900] text-[--Neutral400] rounded-2xl border-Gray600">
                          <SelectGroup>
                            <SelectItem
                              value="planned"
                              className="text-white/90"
                            >
                              <span className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                <span>Planned</span>
                              </span>
                            </SelectItem>
                            <SelectItem
                              value="started"
                              className="text-amber-500"
                            >
                              <span className="flex items-center gap-2">
                                <Loader className="w-4 h-4" />
                                <span>Started</span>
                              </span>
                            </SelectItem>
                            <SelectItem
                              value="completed"
                              className="text-green-500"
                            >
                              <span className="flex items-center gap-2">
                                <CircleCheck className="w-4 h-4" />
                                <span>Completed</span>
                              </span>
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <h2 className="dashboard-section-title mt-5">
            Security Recommendations
          </h2>
          <p className="dashboard-section-description mb-5">
            {activePage === "credential_exposure"
              ? "Based on credential exposure analysis, consider implementing these security measures."
              : activePage === "spoofed_domains"
              ? "Based on spoofed domains analysis, consider implementing these security measures."
              : activePage === "infrastructure"
              ? "Based on infrastructure analysis, consider implementing these security measures."
              : ""}
          </p>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-8 ">
                <h4 className="font-medium text-xl  flex items-center gap-2">
                  Considerations
                </h4>
                <div className="flex items-end flex-col gap-2 w-[300px] mb-2">
                  <span className="text-sm text-[--theme-color]">
                    {allConsiderations.length > 0
                      ? (
                          (allConsiderations.filter(
                            (rec: any) => rec.status === "COMPLETED"
                          ).length /
                            allConsiderations.length) *
                          100
                        ).toFixed(0)
                      : 0}
                    %
                  </span>
                  <Progress
                    gradient={"var(--theme-gradient)"}
                    value={
                      allConsiderations.length > 0
                        ? (allConsiderations.filter(
                            (rec: any) => rec.status === "COMPLETED"
                          ).length /
                            allConsiderations.length) *
                          100
                        : 0
                    }
                    className="h-2 w-full "
                  />
                </div>
              </div>
              <div className="flex gap-2">
                {allConsiderations.map((rec: any, index: any) => (
                  <div
                    key={index}
                    className={`p-6 py-5 flex-1 flex flex-col gap-2 justify-between rounded-lg  border border-[var(--table-border)] bg-[var(--theme-card-bg)]`}
                  >
                    <h5 className="font-normal text-[20px] leading-6">
                      {rec.name}
                    </h5>
                    <p className="text-[12px] font-normal text-[--Neutral400]">
                      {rec.description}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-auto">
                      {/* <RiskBadge
                    variant={
                      rec?.priority?.toLowerCase() === "critical"
                        ? "destructive"
                        : rec?.priority?.toLowerCase() === "medium"
                        ? "secondary"
                        : rec?.priority?.toLowerCase() === "high"
                        ? "destructive"
                        : "outline"
                    }
                    className="text-xs rounded-full px-3 "
                  >
                    {capitalizeFirstLetter(rec?.priority)}
                  </RiskBadge> */}
                      <Select
                        value={rec?.status?.toLowerCase() || "planned"}
                        onValueChange={(value) =>
                          changeRecommendationStatus(
                            "shortTermInitiatives",
                            index,
                            value,
                            rec?.recommendationId
                          )
                        }
                      >
                        <SelectTrigger
                          className={`w-[180px] border border-[var(--table-border)] rounded-full text-white/90 ${
                            rec?.status?.toLowerCase() === "started"
                              ? "text-amber-500 bg-amber-500/10"
                              : rec?.status?.toLowerCase() === "completed"
                              ? "text-green-500 bg-green-500/10"
                              : "bg-[#3D74FF]/10"
                          }`}
                        >
                          <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent className="bg-[--Neutral900] text-[--Neutral400] rounded-2xl border-Gray600">
                          <SelectGroup>
                            <SelectItem
                              value="planned"
                              className="text-white/90"
                            >
                              <span className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                <span>Planned</span>
                              </span>
                            </SelectItem>
                            <SelectItem
                              value="started"
                              className="text-amber-500"
                            >
                              <span className="flex items-center gap-2">
                                <Loader className="w-4 h-4" />
                                <span>Started</span>
                              </span>
                            </SelectItem>
                            <SelectItem
                              value="completed"
                              className="text-green-500"
                            >
                              <span className="flex items-center gap-2">
                                <CircleCheck className="w-4 h-4" />
                                <span>Completed</span>
                              </span>
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between gap-8 mb-2">
                <h4 className="font-medium text-xl ">
                  Short-term Initiatives{" "}
                </h4>
                <div className="flex items-end flex-col gap-2 w-[300px] mb-2">
                  <span className="text-sm text-[--theme-color]">
                    {allShortTermInitiatives.length > 0
                      ? (
                          (allShortTermInitiatives.filter(
                            (rec: any) => rec.status === "COMPLETED"
                          ).length /
                            allShortTermInitiatives.length) *
                          100
                        ).toFixed(0)
                      : 0}
                    %
                  </span>
                  <Progress
                    gradient={"var(--theme-gradient)"}
                    value={
                      allShortTermInitiatives.length > 0
                        ? (allShortTermInitiatives.filter(
                            (rec: any) => rec.status === "COMPLETED"
                          ).length /
                            allShortTermInitiatives.length) *
                          100
                        : 0
                    }
                    className="h-2 w-full "
                  />
                </div>
              </div>
              <div className="flex gap-2  ">
                {allShortTermInitiatives.map((rec: any, index: any) => (
                  <div
                    key={index}
                    className={`p-6 py-5 flex-1 flex flex-col gap-2 justify-between rounded-lg  border border-[var(--table-border)] bg-[var(--theme-card-bg)]`}
                  >
                    <h5 className="font-normal text-[20px] leading-6">
                      {rec.name}
                    </h5>
                    <p className="text-[12px] font-normal text-[--Neutral400]">
                      {rec.description}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-auto">
                      {/* <RiskBadge
                      variant={
                        rec?.priority?.toLowerCase() === "critical"
                          ? "destructive"
                          : rec?.priority?.toLowerCase() === "medium"
                          ? "secondary"
                          : rec?.priority?.toLowerCase() === "high"
                          ? "destructive"
                          : "outline"
                      }
                      className="text-xs rounded-full px-3 "
                    >
                      {capitalizeFirstLetter(rec?.priority)}
                    </RiskBadge> */}
                      <Select
                        value={rec?.status?.toLowerCase() || "planned"}
                        onValueChange={(value) =>
                          changeRecommendationStatus(
                            "shortTermInitiatives",
                            index,
                            value,
                            rec?.recommendationId
                          )
                        }
                      >
                        <SelectTrigger
                          className={`w-[180px] border border-[var(--table-border)] rounded-full text-white/90 ${
                            rec?.status?.toLowerCase() === "started"
                              ? "text-amber-500 bg-amber-500/10"
                              : rec?.status?.toLowerCase() === "completed"
                              ? "text-green-500 bg-green-500/10"
                              : "bg-[#3D74FF]/10"
                          }`}
                        >
                          <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent className="bg-[--Neutral900] text-[--Neutral400] rounded-2xl border-Gray600">
                          <SelectGroup>
                            <SelectItem
                              value="planned"
                              className="text-white/90"
                            >
                              <span className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                <span>Planned</span>
                              </span>
                            </SelectItem>
                            <SelectItem
                              value="started"
                              className="text-amber-500"
                            >
                              <span className="flex items-center gap-2">
                                <Loader className="w-4 h-4" />
                                <span>Started</span>
                              </span>
                            </SelectItem>
                            <SelectItem
                              value="completed"
                              className="text-green-500"
                            >
                              <span className="flex items-center gap-2">
                                <CircleCheck className="w-4 h-4" />
                                <span>Completed</span>
                              </span>
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between gap-8 mb-2">
                <h4 className="font-medium text-xl  ">Strategic Initiatives</h4>
                <div className="flex items-end flex-col gap-2 w-[300px] mb-2">
                  <span className="text-sm text-[--theme-color]">
                    {allStrategicInitiatives.length > 0
                      ? (
                          (allStrategicInitiatives.filter(
                            (rec: any) => rec.status === "COMPLETED"
                          ).length /
                            allStrategicInitiatives.length) *
                          100
                        ).toFixed(0)
                      : 0}
                    %
                  </span>
                  <Progress
                    gradient={"var(--theme-gradient)"}
                    value={
                      allStrategicInitiatives.length > 0
                        ? (allStrategicInitiatives.filter(
                            (rec: any) => rec.status === "COMPLETED"
                          ).length /
                            allStrategicInitiatives.length) *
                          100
                        : 0
                    }
                    className="h-2 w-full "
                  />
                </div>
              </div>
              <div className="flex gap-2">
                {allStrategicInitiatives.map((rec: any, index: any) => (
                  <div
                    key={index}
                    className={`p-6 py-5 flex-1 flex flex-col gap-2 justify-between rounded-lg  border border-[var(--table-border)] bg-[var(--theme-card-bg)]`}
                  >
                    <h5 className="font-normal text-[20px] leading-6">
                      {rec.name}
                    </h5>
                    <p className="text-[12px] font-normal text-[--Neutral400]">
                      {rec.description}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-auto">
                      {/* <RiskBadge
                    variant={
                      rec?.priority?.toLowerCase() === "critical"
                        ? "destructive"
                        : rec?.priority?.toLowerCase() === "medium"
                        ? "secondary"
                        : rec?.priority?.toLowerCase() === "high"
                        ? "destructive"
                        : "outline"
                    }
                    className="text-xs rounded-full px-3 "
                  >
                    {capitalizeFirstLetter(rec?.priority)}
                  </RiskBadge> */}
                      <Select
                        value={rec?.status?.toLowerCase() || "planned"}
                        onValueChange={(value) =>
                          changeRecommendationStatus(
                            "shortTermInitiatives",
                            index,
                            value,
                            rec?.recommendationId
                          )
                        }
                      >
                        <SelectTrigger
                          className={`w-[180px] border border-[var(--table-border)] rounded-full text-white/90 ${
                            rec?.status?.toLowerCase() === "started"
                              ? "text-amber-500 bg-amber-500/10"
                              : rec?.status?.toLowerCase() === "completed"
                              ? "text-green-500 bg-green-500/10"
                              : "bg-[#3D74FF]/10"
                          }`}
                        >
                          <SelectValue placeholder="Select Status" />
                        </SelectTrigger>
                        <SelectContent className="bg-[--Neutral900] text-[--Neutral400] rounded-2xl border-Gray600">
                          <SelectGroup>
                            <SelectItem
                              value="planned"
                              className="text-white/90"
                            >
                              <span className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                <span>Planned</span>
                              </span>
                            </SelectItem>
                            <SelectItem
                              value="started"
                              className="text-amber-500"
                            >
                              <span className="flex items-center gap-2">
                                <Loader className="w-4 h-4" />
                                <span>Started</span>
                              </span>
                            </SelectItem>
                            <SelectItem
                              value="completed"
                              className="text-green-500"
                            >
                              <span className="flex items-center gap-2">
                                <CircleCheck className="w-4 h-4" />
                                <span>Completed</span>
                              </span>
                            </SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SecurityRecommendations;
