import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Shield } from "lucide-react";
import { Badge } from "../ui/badge";
import { capitalizeFirstLetter } from "@/lib/utils";

const MittreAttack = ({ mitreAttackData }: { mitreAttackData: any }) => {
  return (
    <Card>
      <CardHeader className="bg-[---card-background]">
        <CardTitle className="text-2xl font-semibold">
          MITRE ATT&CK Framework Mapping
        </CardTitle>
        <p className="text-sm text-muted-foreground font-normal">
          Threat actor techniques mapped to MITRE ATT&CK framework based on real
          breach data
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="p-4">
            <div className="flex items-center gap-2 mb-4">
              {/* <Shield className="h-5 w-5 text-blue-600" /> */}
              <h3 className="text-2xl font-semibold">Initial Access</h3>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {mitreAttackData.initialAccess.map(
                (technique: any, techIndex: number) => (
                  <div
                    key={techIndex}
                    className={`p-4 rounded-lg border cursor-pointer hover:shadow-md transition-shadow flex flex-col gap-6 ${
                      technique.severity === "critical"
                        ? "border-[--Error600] bg-red-400/5"
                        : technique.severity === "high"
                        ? "border-[--Error600] bg-transparent"
                        : technique.severity === "medium"
                        ? "border-[--Blue800] bg-[#97BBF80D]"
                        : "border-gray-500/40 bg-transparent"
                    }`}
                    // onClick={() => setSelectedTactic(technique.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex flex-col gap-2">
                        <h4 className="font-medium text-lg">
                          {technique.techniqueId}: {technique.techniqueName}
                        </h4>
                        <p className="text-sm text-muted-foreground font-normal">
                          {/* {technique.description} */}
                          Use of legitimate credentials from breaches
                        </p>
                      </div>
                      <Badge
                        variant={
                          technique.severity === "critical"
                            ? "destructive"
                            : technique.severity === "medium"
                            ? "secondary"
                            : technique.severity === "high"
                            ? "destructive"
                            : "outline"
                        }
                        className="text-xs rounded-full"
                      >
                        {capitalizeFirstLetter(technique.severity)}
                      </Badge>
                    </div>

                    <div className=" flex flex-col gap-2 ">
                      <p className="text-base font-normal text-[--Gray50]">
                        Evidence:
                      </p>
                      <p className="text-sm  font-normal text-[--Neutral400]">
                        {technique.evidence}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <p className="text-sm font-semibold text-[--Gray50]">
                        Related Sources:
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {(technique.relatedSources || [])
                          .slice(0, 3)
                          .map((source: any, idx: number) => (
                            <Badge
                              key={idx}
                              variant="outline"
                              className="text-xs rounded-full border-white/20 text-white/20"
                            >
                              {typeof source === "object" && source.Name
                                ? source.Name
                                : String(source)}
                            </Badge>
                          ))}
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className=" p-4">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-2xl font-semibold">Credential Access</h3>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {mitreAttackData.credentialAccess.map(
                (technique: any, techIndex: number) => (
                  <div
                    key={techIndex}
                    className={`p-4 rounded-lg border cursor-pointer hover:shadow-md transition-shadow flex flex-col gap-6  ${
                      technique.severity === "critical"
                        ? "border-[--Error600] bg-red-400/5"
                        : technique.severity === "high"
                        ? "border-red-500  bg-transparent"
                        : technique.severity === "medium"
                        ? "border-[--Blue800] bg-[#97BBF80D]"
                        : "border-gray-500/40 bg-gray-700/10"
                    }`}
                    // onClick={() => setSelectedTactic(technique.id)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex flex-col gap-2">
                        <h4 className="font-semibold text-lg">
                          {technique.techniqueId}: {technique.techniqueName}
                        </h4>
                        <p className="text-sm text-[--Gray400] ">
                          {/* {technique.description} */}
                          Use of legitimate credentials from breaches
                        </p>
                      </div>
                      <Badge
                        variant={
                          technique.severity === "critical"
                            ? "destructive"
                            : technique.severity === "medium"
                            ? "secondary"
                            : technique.severity === "high"
                            ? "destructive"
                            : "outline"
                        }
                        className="text-xs rounded-full"
                      >
                        {capitalizeFirstLetter(technique.severity)}
                      </Badge>
                    </div>

                    <div className="flex flex-col gap-2">
                      <p className="text-base font-normal">Evidence:</p>
                      <p className="text-sm  text-[--Gray400]">
                        {technique.evidence}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <p className="text-sm font-semibold ">Related Sources:</p>
                      <div className="flex flex-wrap gap-1">
                        {(technique.relatedSources || [])
                          .slice(0, 3)
                          .map((source: any, idx: number) => (
                            <Badge
                              key={idx}
                              variant="outline"
                              className="text-xs border-white/20 text-white/20 rounded-full "
                            >
                              {typeof source === "object" && source.Name
                                ? source.Name
                                : String(source)}
                            </Badge>
                          ))}
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-lg p-4">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-2xl font-semibold">Collection</h3>
            </div>

            <div
              className={`grid gap-4 w-full ${
                mitreAttackData?.collection.length > 1
                  ? "md:grid-cols-2"
                  : "grid-cols-1"
              }`}
            >
              {mitreAttackData?.collection.map(
                (technique: any, techIndex: number) => (
                  <div
                    key={techIndex}
                    className={`w-full p-4 rounded-lg border cursor-pointer hover:shadow-md transition-shadow flex flex-col gap-6 ${
                      technique.severity === "critical"
                        ? "border-[--Error600] bg-red-400/5"
                        : technique.severity === "high"
                        ? "border-red-500 bg-transparent"
                        : technique.severity === "medium"
                        ? "border-[--Blue800] bg-[#97BBF80D]"
                        : "border-gray-500/40 bg-transparent"
                    }`}
                    // onClick={() => setSelectedTactic(technique.id)}
                  >
                    <div className="flex items-start justify-between ">
                      <div className="flex flex-col gap-2">
                        <h4 className="font-semibold text-lg">
                          {technique.techniqueId}: {technique.techniqueName}
                        </h4>
                        <p className="text-sm text-[--Gray400]">
                          {/* {technique.description} */}
                          Use of legitimate credentials from breaches
                        </p>
                      </div>
                      <Badge
                        variant={
                          technique.severity === "critical"
                            ? "destructive"
                            : technique.severity === "medium"
                            ? "secondary"
                            : technique.severity === "high"
                            ? "destructive"
                            : "outline"
                        }
                        className="text-xs rounded-full"
                      >
                        {capitalizeFirstLetter(technique.severity)}
                      </Badge>
                    </div>

                    <div className="flex flex-col gap-2">
                      <p className="text-base font-normal">Evidence:</p>
                      <p className="text-sm  text-[--Gray400]">
                        {technique.evidence}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <p className="text-sm font-medium text-[--Gray50]">
                        Related Sources:
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {(technique.relatedSources || [])
                          .slice(0, 3)
                          .map((source: any, idx: number) => (
                            <Badge
                              key={idx}
                              variant="outline"
                              className="text-xs border-white/20 text-white/20 rounded-full "
                            >
                              {typeof source === "object" && source.Name
                                ? source.Name
                                : String(source)}
                            </Badge>
                          ))}
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MittreAttack;
