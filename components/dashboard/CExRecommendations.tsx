"use client";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../customComponents/card";
import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "../ui/progress";
import { capitalizeFirstLetter } from "@/lib/utils";
import { RiskBadge } from "../customComponents/riskbadges";

const CExRecommendations = ({
  recommendations = {
    description: "",
    considerations: [],
    shortTermInitiatives: [],
    strategicInitiatives: [],
    monitoringMetrics: [],
  },
  handleRecommendationClick,
}: {
  recommendations: {
    description: string;
    considerations: any[];
    shortTermInitiatives: any[];
    strategicInitiatives: any[];
    monitoringMetrics: string[];
  };
  handleRecommendationClick: (rec: any) => void;
}) => {
  if (!recommendations) return null;
  const [allConsiderations, setAllConsiderations] = useState<any[]>([]);
  const [allShortTermInitiatives, setAllShortTermInitiatives] = useState<any[]>(
    []
  );
  const [allStrategicInitiatives, setAllStrategicInitiatives] = useState<any[]>(
    []
  );

  const changeRecommendationStatus = (
    type: string,
    index: number,
    value: string
  ) => {
    if (type === "considerations") {
      setAllConsiderations(
        allConsiderations.map((c, i) =>
          i === index ? { ...c, completed: value } : c
        )
      );
    }
    if (type === "shortTermInitiatives") {
      setAllShortTermInitiatives(
        allShortTermInitiatives.map((c, i) =>
          i === index ? { ...c, completed: value } : c
        )
      );
    }
    if (type === "strategicInitiatives") {
      setAllStrategicInitiatives(
        allStrategicInitiatives.map((c, i) =>
          i === index ? { ...c, completed: value } : c
        )
      );
    }
  };

  useEffect(() => {
    if (recommendations.considerations) {
      const newConsiderations =
        recommendations?.considerations?.map((c) => ({
          ...c,
          completed: "toAddress",
        })) || [];
      setAllConsiderations(newConsiderations);
    }
    if (recommendations.shortTermInitiatives) {
      const newShortTermInitiatives =
        recommendations?.shortTermInitiatives?.map((c) => ({
          ...c,
          completed: "toAddress",
        })) || [];
      setAllShortTermInitiatives(newShortTermInitiatives);
    }
    if (recommendations.strategicInitiatives) {
      const newStrategicInitiatives =
        recommendations?.strategicInitiatives?.map((c) => ({
          ...c,
          completed: "toAddress",
        })) || [];
      setAllStrategicInitiatives(newStrategicInitiatives);
    }
  }, [recommendations]);

  return (
    <Card className="">
      <CardHeader>
        <CardTitle className=" text-2xl font-semibold">
          Security Recommendations
        </CardTitle>
        <p className=" text-[--Gray400] font-normal">
          {recommendations?.description}
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-2xl  flex items-center gap-2">
                Considerations
              </h4>
            </div>
            <div className="space-y-3">
              {allConsiderations.map((rec: any, index: any) => (
                <div
                  key={index}
                  className={`p-6  border rounded-lg ${
                    rec.priority.toLowerCase() === "critical"
                      ? "border-[--Error600] bg-[#BB2C210D]"
                      : rec.priority.toLowerCase() === "high"
                      ? "border-[--Error600] bg-[#97BBF80D]"
                      : rec.priority.toLowerCase() === "medium"
                      ? "border-[--Blue800] bg-[#97BBF80D]"
                      : "border-gray-500/40 bg-gray-700/10"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-medium text-lg leading-6">
                      {/* {rec.completed === "resolved" ? (
                        <span className="text-green-500">✓</span>
                      ) : (
                        <span className="text-red-500"> </span>
                      )} */}
                      {rec.title}
                    </h5>
                    <RiskBadge
                      variant={
                        rec.priority?.toLowerCase() === "critical"
                          ? "destructive"
                          : rec.priority?.toLowerCase() === "medium"
                          ? "secondary"
                          : rec.priority?.toLowerCase() === "high"
                          ? "destructive"
                          : "outline"
                      }
                      className="text-xs rounded-full px-3 ml-1"
                    >
                      {capitalizeFirstLetter(rec.priority)}
                    </RiskBadge>
                    <div className="flex gap-1">
                      {/* <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRecommendationClick(rec)}
                          className="h-6 w-6 p-0"
                        >
                          <ChevronLeft className="h-3 w-3" />
                        </Button> */}
                    </div>
                  </div>
                  <p className="text-sm text-[--Neutral400]">
                    {rec.description}
                  </p>
                  <div className="flex gap-2 mt-2">
                    {/* <Badge variant="secondary" className="text-xs">
                                  {rec.timeline}
                                </Badge> */}
                  </div>
                  <Select
                    defaultValue="toAddress"
                    onValueChange={(value) =>
                      changeRecommendationStatus("considerations", index, value)
                    }
                  >
                    <SelectTrigger className="w-[180px] mt-3 border border-[--Neutral600] rounded-full text-[--Neutral400]">
                      <SelectValue placeholder="Select Status" className="" />
                    </SelectTrigger>
                    <SelectContent className="bg-[--Neutral900] text-[--Neutral400] rounded-2xl border-Gray600">
                      <SelectGroup>
                        {/* <SelectLabel >Status</SelectLabel> */}
                        <SelectItem value="toAddress">To address</SelectItem>
                        <SelectItem value="planned">Planned</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-2xl mb-2">
                Short-term Initiatives{" "}
              </h4>
            </div>
            <div className="space-y-3">
              {allShortTermInitiatives.map((rec: any, index: any) => (
                <div
                  key={index}
                  className={`p-6  border rounded-lg ${
                    rec.priority.toLowerCase() === "critical"
                      ? "border-[--Error600] bg-[#BB2C210D]"
                      : rec.priority.toLowerCase() === "high"
                      ? "border-[--Error600] bg-[#97BBF80D]"
                      : rec.priority.toLowerCase() === "medium"
                      ? "border-[--Blue800] bg-[#97BBF80D]"
                      : "border-gray-500/40 bg-gray-700/10"
                  }`}
                >
                  {" "}
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-medium   text-lg leading-6">
                      {/* {rec.completed === "resolved" ? (
                        <span className="text-green-500">✓</span>
                      ) : (
                        <span className="text-red-500"> </span>
                      )} */}
                      {rec.title}
                    </h5>
                    <RiskBadge
                      variant={
                        rec.priority?.toLowerCase() === "critical"
                          ? "destructive"
                          : rec.priority?.toLowerCase() === "medium"
                          ? "secondary"
                          : rec.priority?.toLowerCase() === "high"
                          ? "destructive"
                          : "outline"
                      }
                      className="text-xs rounded-full px-3 ml-1"
                    >
                      {capitalizeFirstLetter(rec.priority)}
                    </RiskBadge>
                    <div className="flex gap-1">
                      {/* <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRecommendationClick(rec)}
                          className="h-6 w-6 p-0"
                        >
                          <ChevronLeft className="h-3 w-3" />
                        </Button> */}
                    </div>
                  </div>
                  <p className="text-sm text-[--Neutral400]">
                    {rec.description}
                  </p>
                  <div className="flex gap-2 mt-2">
                    {/* <Badge
                                    variant="secondary"
                                    className="text-xs"
                                  >
                                    {rec.timeline}
                                  </Badge> */}
                  </div>
                  <Select
                    defaultValue="toAddress"
                    onValueChange={(value) =>
                      changeRecommendationStatus(
                        "shortTermInitiatives",
                        index,
                        value
                      )
                    }
                  >
                    <SelectTrigger className="w-[180px] mt-3 border border-[--Neutral600] rounded-full text-[--Neutral400]">
                      <SelectValue placeholder="Select Status" className="" />
                    </SelectTrigger>
                    <SelectContent className="bg-[--Neutral900] text-[--Neutral400] rounded-2xl border-Gray600">
                      <SelectGroup>
                        {/* <SelectLabel >Status</SelectLabel> */}
                        <SelectItem value="toAddress">To address</SelectItem>
                        <SelectItem value="planned">Planned</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-2xl mb-2 ">
                Strategic Initiatives
              </h4>
              {/* <Progress
                value={
                  allStrategicInitiatives.length > 0
                    ? (allStrategicInitiatives.filter(
                        (rec: any) => rec.completed === "resolved"
                      ).length /
                        allStrategicInitiatives.length) *
                      100
                    : 0
                }
                className="w-1/2"
                color="blue"
              /> */}
            </div>
            <div className="space-y-3">
              {allStrategicInitiatives.map((rec: any, index: any) => (
                <div
                  key={index}
                  className={`p-6  border rounded-lg ${
                    rec.priority.toLowerCase() === "critical"
                      ? "border-[--Error600] bg-[#BB2C210D]"
                      : rec.priority.toLowerCase() === "high"
                      ? "border-[--Error600] bg-[#97BBF80D]"
                      : rec.priority.toLowerCase() === "medium"
                      ? "border-[--Blue800] bg-[#97BBF80D]"
                      : "border-gray-500/40 bg-gray-700/10"
                  }`}
                >
                  {" "}
                  <div className="flex items-start justify-between mb-2">
                    <h5 className="font-medium text-lg leading-6">
                      {/* {rec.completed === "resolved" ? (
                        <span className="text-green-500">✓</span>
                      ) : (
                        <span className="text-red-500"> </span>
                      )} */}
                      {rec.title}
                    </h5>
                    <RiskBadge
                      variant={
                        rec.priority?.toLowerCase() === "critical"
                          ? "destructive"
                          : rec.priority?.toLowerCase() === "medium"
                          ? "secondary"
                          : rec.priority?.toLowerCase() === "high"
                          ? "destructive"
                          : "outline"
                      }
                      className="text-xs rounded-full px-3 ml-1"
                    >
                      {capitalizeFirstLetter(rec.priority)}
                    </RiskBadge>

                    <div className="flex gap-1">
                      {/* <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRecommendationClick(rec)}
                          className="h-6 w-6 p-0"
                        >
                          <ChevronLeft className="h-3 w-3" />
                        </Button> */}
                      {/* <Badge variant="outline" className="text-xs">
                                    {rec.timeline}
                                  </Badge> */}
                    </div>
                  </div>
                  <p className="text-sm text-[--Neutral400]">
                    {rec.description}
                  </p>
                  <Select
                    defaultValue="toAddress"
                    onValueChange={(value) =>
                      changeRecommendationStatus(
                        "strategicInitiatives",
                        index,
                        value
                      )
                    }
                  >
                    <SelectTrigger className="w-[180px] mt-3 border border-[--Neutral600] rounded-full text-[--Neutral400]">
                      <SelectValue placeholder="Select Status" className="" />
                    </SelectTrigger>
                    <SelectContent className="bg-[--Neutral900] text-[--Neutral400] rounded-2xl border-Gray600">
                      <SelectGroup>
                        {/* <SelectLabel >Status</SelectLabel> */}
                        <SelectItem value="toAddress">To address</SelectItem>
                        <SelectItem value="planned">Planned</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
          </div>

          {/* <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-2xl mb-2">
                Monitoring & Metrics
              </h4>
              <ul className="text-sm space-y-2">
                {recommendations.monitoringMetrics.map(
                  (item: string, idx: number) => (
                    <li key={idx}>{item}</li>
                  )
                )}
              </ul>
            </div>
          </div> */}
        </div>
      </CardContent>
    </Card>
  );
};

export default CExRecommendations;
