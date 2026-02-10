"use client";
import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import BreachDetailsModalContent from "@/components/dashboard/usecases/credential-exposure/BreachDetailsModalContent";
import { IoPersonCircleOutline } from "react-icons/io5";
import { FaBuildingUser, FaFolderClosed, FaLinkedin } from "react-icons/fa6";
import Link from "next/link";
import { AiFillDatabase } from "react-icons/ai";
import { GoPasskeyFill } from "react-icons/go";
import { ArrowLeft, Circle, CircleCheck, CircleX, Loader2 } from "lucide-react";
import ClassicLoader from "@/components/loader";
import ShowPassword from "@/components/customComponents/ShowPassword";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const sampleData = [
  {
    email: "sclowy.com@lookiero.com",
    breaches: [
      {
        email: "sclowy.com@lookiero.com",
        breach_name: "",
        breach_date: null,
        password: "",
        description: "",
        source: "",
        source_category: "DATA_AGGREGATOR",
      },
      {
        email: "sclowy.com@lookiero.com",
        breach_name: "",
        breach_date: null,
        password: "",
        description: "",
        source: "",
        source_category: "DATA_AGGREGATOR",
      },
      {
        email: "sclowy.com@lookiero.com",
        breach_name: "",
        breach_date: null,
        password: "",
        description: "",
        source: "",
        source_category: "DATA_AGGREGATOR",
      },
    ],
  },
];

const IdentityOverviewKpi = ({
  filteredEmails,
  onBreachDataClick,
  sessionId,
  apolloData,
  userType,
  filter,
}: {
  onBreachDataClick: (data: any) => void;
  sessionId: string | null;
  apolloData: any[];
  userType: number;
  filteredEmails?: string[];
  filter?: string;
}) => {
  // console.log(breachesByEmailData, "breachesByEmailData");

  const [breachesByEmailData, setBreachesByEmailData] = useState<any>([]);
  const [breachData, setBreachData] = useState<any>(null);
  const [breachDataOpen, setBreachDataOpen] = useState(false);
  const [selectedItemIndex, setSelectedItemIndex] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [totalResolved, setTotalResolved] = useState<number>(0);
  const [totalNotResolved, setTotalNotResolved] = useState<number>(0);
  const getBreachesByEmailData = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "/api/dashboard/breaches-by-email?sessionId=" + sessionId
      );
      const data = await response.json();
      console.log("data", data);
      if (filter === "Total Exposures") {
        setBreachesByEmailData(data);
      } else if (filter === "Password Exposures") {
        setBreachesByEmailData(data.filter((item: any) => {
          return item.breaches.some((breach: any) => breach.password !== null && breach.password !== "");
        }));
      } else if (filter === "Critical Risk") {
        setBreachesByEmailData(data.filter((item: any) => {
          return item.breaches.some((breach: any) => {
            if (breach.breach_date !== null && breach.breach_date !== "" && breach.password !== null && breach.password !== "") {
              const breachDate = new Date(breach.breach_date);
              const now = new Date();
              const oneYearAgo = new Date();
              oneYearAgo.setFullYear(now.getFullYear() - 1);

              if (breachDate >= oneYearAgo && breachDate <= now) {
                return true;
              }
            }
            return false;
          });
        }));
      } else if (filter === "Breached Accounts") {
        setBreachesByEmailData(data);
      }
    } catch (error) {
      console.error(error, "Error fetching breaches by email data");
    } finally {
      setLoading(false);
    }
  };

  const handleBreachDataClick = (data: any = {}) => {
    setBreachData(data);
    setBreachDataOpen(true);
  };

  const toggleBreachResolved = async (breach: any) => {
    // console.log("sessionId", sessionId);
    console.log("breach", breach);
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sessionId,
        breachId: breach.breach_id,
        // resolved: breach.resolved,
        resolved_status: breach.resolved_status,
      }),
    };
    const response = await fetch(
      "/api/dashboard/toggle-breach-resolved",
      options
    );
    const data = await response.json();
    updateBreachesByEmailData(data?.data);
  };
  const updateBreachesByEmailData = (updatedBreach: any) => {
    console.log("updatedBreach", updatedBreach);
    const updatedData =
      breachesByEmailData?.map((item: any) => {
        if (item.email === updatedBreach.email) {
          const updatedBreaches =
            item.breaches?.map((br: any) => {
              if (br.breach_id === updatedBreach.breach_id) {
                return updatedBreach;
              }
              return br;
            }) || [];
          return {
            ...item,
            breaches: [...updatedBreaches],
          };
        }
        return item;
      }) || [];

    setBreachesByEmailData(updatedData);
    setBreachData(updatedBreach);
    // setBreachDataOpen(true);
  };

  const handleToggleBreachResolved = (breach: any, value: string) => {
    console.log("breach", breach);
    console.log("value", value);
    const newBreach = {
      ...breach,
      resolved_status: value.includes("unresolved") ? 0 : value.includes("resolved") ? 1 : value.includes("risk_accepted") ? 2 : 0,
    };
    toggleBreachResolved(newBreach);
    setBreachData({
      ...breach,
      resolved: value.includes("unresolved") ? false : value.includes("resolved") ? true : false,
      resolved_status: value.includes("unresolved") ? 0 : value.includes("resolved") ? 1 : value.includes("risk_accepted") ? 2 : 0,
    });
  };

  useEffect(() => {
    let resolvedCount = 0;
    let notResolvedCount = 0;
    if (breachesByEmailData.length > 0) {
      breachesByEmailData.forEach((account: any, accIndex: number) => {
        if (account.resolved) {
          resolvedCount++;
        } else {
          notResolvedCount++;
        }

      });
    }
    setTotalResolved(resolvedCount);
    setTotalNotResolved(notResolvedCount);
  }, [breachesByEmailData]);

  useEffect(() => {
    if (sessionId && sessionId !== "") {
      getBreachesByEmailData();
    }
  }, [sessionId]);
  return (
    <>
      {loading ? (
        <div className="flex justify-center items-center  py-10 min-h-[calc(100vh-200px)]">
          <ClassicLoader />
        </div>
      ) : (
        <>
          <h2 className="text-2xl font-bold text-[--theme-text] mt-5 mb-2">
            Overview
            <span className="text-xl font-bold text-[#72ec59] ml-5">
              {totalResolved}
            </span>
            <span className="text-sm font-normal text-[--theme-text-secondary] ml-1">Resolved</span>
            <span className="text-xl font-normal text-[#d4bf44] ml-3">
              {totalNotResolved}
            </span>
            <span className="text-sm font-normal text-[--theme-text-secondary] ml-1">Not Resolved</span>
          </h2>
          <div className="p-[6px] dashboard-card grid grid-cols-1 lg:grid-cols-4 gap-2 bg-[--theme-card-bg] rounded-lg">
            <div className="col-span-1 flex flex-col gap-2 bg-[--theme-bg] p-2 rounded-md overflow-auto max-h-[660px] scrollbar-thin">
              {breachesByEmailData?.map((account: any, index: number) => (
                <div
                  className={`flex items-center gap-2 px-2 py-3 rounded-lg  cursor-pointer transition-all ease-in duration-200 ${selectedItemIndex === index
                    ? "bg-[--theme-color] text-[#ffffff]"
                    : "bg-[--theme-card-bg] text-[--theme-text]"
                    }`}
                  key={index}
                  onClick={() => setSelectedItemIndex(index)}
                >
                  {account?.apolloResponse?.photo_url ||
                    account?.apolloResponse?.socials?.photo ? (
                    <img
                      width={32}
                      height={32}
                      src={account?.apolloResponse?.photo_url}
                      srcSet={
                        account?.apolloResponse?._imgFailed ? "" : undefined
                      }
                      alt=""
                      className="rounded-full"
                      onError={(e) => {
                        (e.target as HTMLImageElement).onerror = null; // Prevents infinite callback loop
                        (e.target as HTMLImageElement).src =
                          "/icon/person-circle.svg";
                        // Mark on the item to prevent blinking & ensure srcSet remains ""
                        account.apolloResponse._imgFailed = true;
                        (e.target as HTMLImageElement).srcset = "";
                      }}
                      style={{ objectFit: "cover" }}
                    />
                  ) : (
                    <IoPersonCircleOutline className="w-[32px] h-[32px] text-[--theme-text-secondary]" />
                  )}
                  <div className="w-full overflow-hidden">
                    <p className="text-[14px] font-semibold  overflow-hidden text-ellipsis whitespace-nowrap">
                      {account?.apolloResponse?.name || "Name not found"}
                    </p>
                    <p className="text-[12px] font-semibold  overflow-hidden text-ellipsis whitespace-nowrap">
                      {account?.apolloResponse?.email || account?.email}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="col-span-1 lg:col-span-3 p-3 bg-[--theme-bg] rounded-md">
              <div className="px-2 border-b border-[#2b2b2b] pb-3">
                <div className="flex items-end  gap-2">
                  <h2 className="text-[18px] font-normal text-[--theme-text]">
                    {breachesByEmailData[selectedItemIndex]?.apolloResponse
                      ?.name || "Name not found"}
                  </h2>
                  <span>·</span>
                  <span className="text-[12px] italic mb-[2px] font-normal text-[--theme-text-secondary]">
                    (
                    {breachesByEmailData[selectedItemIndex]?.apolloResponse
                      ?.email || breachesByEmailData[selectedItemIndex]?.email}
                    )
                  </span>
                </div>
                <p className="text-[12px] font-normal text-[--theme-text-secondary] mt-1 break-words text-wrap">
                  {breachesByEmailData[selectedItemIndex]?.apolloResponse
                    ?.headline || "Details not found"}
                </p>
              </div>
              {/* account details */}
              {breachesByEmailData[selectedItemIndex]?.apolloResponse.name && (
                <div className="p-2 grid grid-cols-2 lg:grid-cols-3 gap-2">
                  <div className="flex flex-col gap-1 p-2 py-3">
                    <label className="text-[12px] font-normal text-[--theme-text-secondary]">
                      title
                    </label>
                    <p className="text-[14px] font-normal text-[--theme-text]">
                      {breachesByEmailData[selectedItemIndex]?.apolloResponse
                        ?.title || "Not Found"}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 p-2 py-3">
                    <label className="text-[12px] font-normal text-[--theme-text-secondary]">
                      Location
                    </label>
                    <p className="text-[14px] font-normal text-[--theme-text]">
                      {breachesByEmailData[selectedItemIndex]?.apolloResponse
                        ?.formatted_address ||
                        `${breachesByEmailData[selectedItemIndex]?.city ||
                        "Not Found"
                        }, ${breachesByEmailData[selectedItemIndex]?.country ||
                        "Not Found"
                        }`}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 p-2 py-3">
                    <label
                      htmlFor=""
                      className="text-[10px] font-normal text-[--theme-text-secondary]"
                    >
                      Profile
                    </label>
                    {breachesByEmailData[selectedItemIndex]?.apolloResponse
                      ?.linkedin_url ? (
                      <Link
                        href={
                          breachesByEmailData[selectedItemIndex]?.apolloResponse
                            ?.linkedin_url
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 "
                      >
                        <FaLinkedin className="w-[14px] h-[14px] text-[#5991e4]" />
                        <span className="text-[12px] font-normal text-[#5991e4] hover:underline">
                          LinkedIn
                        </span>
                      </Link>
                    ) : (
                      <p className="text-[14px] font-normal text-[--theme-text]">
                        Not Found
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col gap-1 p-2 py-3">
                    <label
                      htmlFor=""
                      className="text-[10px] font-normal text-[--theme-text-secondary]"
                    >
                      Organization
                    </label>
                    {breachesByEmailData[selectedItemIndex]?.apolloResponse
                      ?.organization?.name ? (
                      <Link
                        href={
                          breachesByEmailData[selectedItemIndex]?.apolloResponse
                            ?.organization?.website_url ||
                          "https://www.google.com/search?q=" +
                          breachesByEmailData[selectedItemIndex]
                            ?.apolloResponse?.organization?.name
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 "
                      >
                        <FaBuildingUser className="w-[14px] h-[14px] text-[#41af81]" />
                        <span className="text-[12px] font-normal text-[#41af81] hover:underline">
                          {
                            breachesByEmailData[selectedItemIndex]
                              ?.apolloResponse?.organization?.name
                          }
                        </span>
                      </Link>
                    ) : (
                      <p className="text-[14px] font-normal text-[--theme-text]">
                        Not Found
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1 p-2 py-3">
                    <label className="text-[12px] font-normal text-[--theme-text-secondary]">
                      Organization Phone
                    </label>
                    <p className="text-[14px] font-normal text-[--theme-text]">
                      {breachesByEmailData[selectedItemIndex]?.apolloResponse
                        ?.organization?.phone || "Not Found"}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 p-2 py-3">
                    <label className="text-[12px] font-normal text-[--theme-text-secondary]">
                      Personal Emails
                    </label>
                    <p className="text-[14px] font-normal text-[--theme-text]">
                      {breachesByEmailData[
                        selectedItemIndex
                      ]?.apolloResponse?.personal_emails?.join(", ") ||
                        "Not Found"}
                    </p>
                  </div>
                </div>
              )}
              {/* breaches List */}
              {/* {breachesByEmailData[selectedItemIndex]?.breaches?.length > 0 && (
                <Accordion
                  type="single"
                  collapsible
                  className="w-full bg-[#ffffff00] py-[10px] px-[16px] rounded-xl border border-[#ffffff11] mt-2"
                  defaultValue=""
                >
                  <AccordionItem
                    value="item-1"
                    className="border-b-0 items-baseline"
                  >
                    <AccordionTrigger className="p-0 pb-2 m-0">
                      <p className="text-[14px] font-normal text-[#e7e7e7]">
                        <span className="text-[#ffffff] text-xl mr-2">
                          {
                            breachesByEmailData[selectedItemIndex]?.breaches
                              ?.length
                          }
                        </span>
                        Total Breach Sources
                      </p>
                    </AccordionTrigger>
                    <AccordionContent className="flex flex-col gap-4 text-balance">
                      <div className=" grid grid-cols-2 gap-4 mt-4 max-h-[200px] overflow-y-auto">
                        {breachesByEmailData[selectedItemIndex]?.breaches?.map(
                          (breach: any, index: number) => (
                            <div
                              key={index}
                              className="border border-gray-400/30 rounded-lg p-3 hover:bg-gray-800/30 cursor-pointer"
                              onClick={() => handleBreachDataClick(breach)}
                            >
                              <div className="flex items-center gap-2">
                                {breach.source_category ===
                                "ACCOUNT_LOGIN_SITE" ? (
                                  <GoPasskeyFill
                                    size={18}
                                    className="text-orange-500"
                                  />
                                ) : breach.source_category ===
                                  "DATA_AGGREGATOR" ? (
                                  <AiFillDatabase
                                    size={18}
                                    className="text-orange-500"
                                  />
                                ) : breach.source_category ===
                                  "DATA_BREACH_SITE" ? (
                                  <AiFillDatabase
                                    size={18}
                                    className="text-orange-500"
                                  />
                                ) : (
                                  <FaFolderClosed
                                    size={18}
                                    className="text-orange-500"
                                  />
                                )}
                                <p className="text-sm font-thin text-gray-100">
                                  {breach.breach_name}
                                </p>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              )} */}
              {breachesByEmailData[selectedItemIndex]?.breaches?.length > 0 && (
                <Accordion
                  type="single"
                  collapsible
                  className="w-full bg-[#ffffff00] py-[10px] px-[16px] rounded-xl border border-[#ffffff00] mt-2"
                  defaultValue="item-1"
                >
                  <AccordionItem
                    value="item-1"
                    className="border-b-0 items-baseline"
                    defaultChecked={true}
                  >
                    <AccordionTrigger className="p-0 pb-2 m-0 no-underline hover:no-underline focus:no-underline">
                      <p className="text-[18px] font-normal text-[--theme-text-secondary] ">
                        <span className="text-[48px] font-medium text-[#E78300] mr-2">
                          {
                            breachesByEmailData[selectedItemIndex]?.breaches
                              ?.length
                          }
                        </span>
                        Total Breach Sources
                        <span className="text-[12px] font-normal  mx-2 ml-4">
                          <span className="text-[#3aec58] font-bold text-xl">
                            {
                              breachesByEmailData[selectedItemIndex]?.breaches?.filter((breach: any) => breach.resolved_status === 1).length
                            }
                          </span>
                          <span className="text-[#9e9e9e] font-bold text-sm ml-1">Resolved</span>

                        </span>
                        <span className="text-[12px] font-normal  mx-2">
                          <span className="text-[#e96e3d] font-bold text-xl">
                            {
                              breachesByEmailData[selectedItemIndex]?.breaches?.filter((breach: any) => breach.resolved_status === 0).length
                            }
                          </span>
                          <span className="text-[#9e9e9e] font-bold text-sm ml-1">Not Resolved</span>
                        </span>
                      </p>
                    </AccordionTrigger>
                    <AccordionContent className="flex flex-col gap-4 text-balance">
                      <Table
                        className="w-full dashboard-table"
                        containerClassName="max-h-[300px] overflow-y-auto mt-2 scrollbar-thin"
                      >
                        <TableHeader>
                          <TableRow>
                            <TableHead>Breach Source</TableHead>
                            <TableHead>Breach Date</TableHead>
                            <TableHead>Password</TableHead>
                            <TableHead>Leak Type</TableHead>
                            <TableHead>Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {breachesByEmailData[
                            selectedItemIndex
                          ]?.breaches?.map((breach: any, index: number) => (
                            <TableRow key={index}>
                              <TableCell
                                className="cursor-pointer hover:underline"
                                onClick={() => handleBreachDataClick(breach)}
                              >
                                <span className="flex items-center gap-2">
                                  {breach.source}

                                  {breach.source_category === "ACCOUNT_LOGIN_SITE" && breach.password && breach.password.length >
                                    0 ? <GoPasskeyFill className="w-3 h-3 text-[#cfcfcf]" /> : <FaFolderClosed className="w-3 h-3 text-[#cfcfcf]" />}
                                </span>
                              </TableCell>
                              <TableCell>{breach.breach_date}</TableCell>
                              <TableCell>{breach.password ? <ShowPassword password={breach.password} /> : "Unknown"}</TableCell>
                              <TableCell>{breach.source_category}</TableCell>
                              <TableCell className="w-[180px]">
                                {/* <span className="flex items-center gap-2">
                                  {breach.resolved ? (
                                    <CircleCheck className="w-4 h-4 text-[#1cb85d]" />
                                  ) : (
                                    <Circle className="w-4 h-4 " />
                                  )}

                                  {breach.resolved ? "Resolved" : "Test"}
                                </span> */}
                                {/* breachData.password &&
            breachData.password.length > 0 &&
            breachData.source_category === "ACCOUNT_LOGIN_SITE" */}


                                <Select key={`${selectedItemIndex}-${index}`}
                                  defaultValue={breach.resolved_status === 0 ? `unresolved` : breach.resolved_status === 1 ? `resolved` : `risk_accepted`}
                                  value={breach.resolved_status === 0 ? `unresolved` : breach.resolved_status === 1 ? `resolved` : `risk_accepted`}
                                  onValueChange={(value) => handleToggleBreachResolved(breach, value)}>
                                  <SelectTrigger className="w-[180px] border-none" >
                                    <SelectValue placeholder="Select Status" />
                                  </SelectTrigger>
                                  <SelectContent>

                                    <SelectItem value={`resolved`} >
                                      <span className="flex items-center gap-2">
                                        <CircleCheck className="w-4 h-4 " />
                                        {/* {breach.source_category === "ACCOUNT_LOGIN_SITE" && breach.password && breach.password.length > 0 ? "Resolved" : "Risk Accepted"} */}
                                        Resolved
                                      </span>
                                    </SelectItem>
                                    <SelectItem value={`unresolved`}>
                                      <span className="flex items-center gap-2">
                                        <CircleX className="w-4 h-4 " />
                                        Unresolved
                                      </span>
                                    </SelectItem>

                                    <SelectItem value={`risk_accepted`}>
                                      <span className="flex items-center gap-2">
                                        <Circle className="w-4 h-4 " />
                                        Risk Accepted
                                      </span>
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              )}
            </div>
          </div>
        </>
      )}
      <Dialog open={breachDataOpen} onOpenChange={setBreachDataOpen}>
        {breachData && (
          <DialogContent className="sm:max-w-[425px] custom-dialog">
            <DialogHeader>
              <DialogTitle>
                {breachesByEmailData[selectedItemIndex]?.email}
              </DialogTitle>
              <p className="text-2xl font-bold pt-1">
                {breachesByEmailData[selectedItemIndex]?.breaches?.length}{" "}
                <span className="text-[12px] font-normal text-[#bbbbbb]">
                  Total Breaches Found
                </span>
              </p>
            </DialogHeader>
            <BreachDetailsModalContent
              breachData={breachData}
              toggleBreachResolved={handleToggleBreachResolved}
            />
          </DialogContent>
        )}
      </Dialog>
    </>
  );
};

export default IdentityOverviewKpi;
