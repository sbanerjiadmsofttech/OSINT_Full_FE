"use client";
import { useSession } from "next-auth/react";
import React, { Suspense, useEffect, useState } from "react";
import {
  Table,
  TableCaption,
  TableHeader,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@/components/ui/table";
import {
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
} from "react-icons/io5";
import { TbLoader } from "react-icons/tb";
import { MdOutlineDelete } from "react-icons/md";
import { useRouter } from "next/navigation";
import { showToast } from "@/components/customComponents/toast";
import ClassicLoader from "@/components/loader";
import BorderAnimatedLoader from "@/components/loaders/BorderAnimatedLoader";

const SearchHistoryPage = () => {
  const { data: session } = useSession({ required: true });
  const [scanHistory, setScanHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();

  const getScanHistory = async () => {
    try {
      const response = await fetch("/api/getScanHistory");
      const data = await response.json();
      if (response.ok) {
        setScanHistory(data?.data || []);
      } else {
        showToast("Failed to get scan history", {
          type: "error",
          icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
        });
      }
    } catch (error) {
      showToast("Error getting scan history", {
        type: "error",
        icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteSearchHistory = async (sessionId: string) => {
    try {
      const response = await fetch("/api/deleteSearchHistory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId }),
      });
      if (response.ok) {
        getScanHistory();
        showToast("Scan deleted successfully", {
          type: "success",
          icon: (
            <IoCheckmarkCircleOutline className="text-2xl text-green-500" />
          ),
        });
      } else {
        showToast("Failed to delete scan", {
          type: "error",
          icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
        });
      }
    } catch (error) {
      showToast("Error deleting scan", {
        type: "error",
        icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
      });
    }
  };

  useEffect(() => {
    if (session && session.user?.name) {
      getScanHistory();
    }
  }, [session?.user?.name]);
  return (
    <>
      {loading ? (
        <BorderAnimatedLoader />
      ) : (
        <div className="content">
          <h1 className="text-2xl font-bold text-[--theme-text]">Previous Scans</h1>
          <Table className="w-full dashboard-table history mt-5">
            <TableCaption>A list of your recent scans.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">Search Query</TableHead>
                <TableHead className="w-[120px]">Status</TableHead>
                <TableHead className="">Completed At</TableHead>
                <TableHead className="w-[350px] ">
                  <p className="flex w-full justify-between items-center gap-2">
                    <span>Use Cases</span>
                    <span>Risk Score</span>
                  </p>
                </TableHead>
                <TableHead className="w-[120px] text-center">Results</TableHead>
                <TableHead className="w-[120px] text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {scanHistory.map((history) => (
                <TableRow key={history.sessionId} className="py-2">
                  <TableCell className="font-medium text-[--theme-text] font-geist-mono">
                    {history.searchQuery}
                  </TableCell>
                  <TableCell className="w-[120px]">
                    {history.status === "COMPLETED" ? (
                      <span className="text-green-500">Completed</span>
                    ) : (
                      <span className="text-yellow-500">Running</span>
                    )}
                  </TableCell>
                  <TableCell className="w-[200px] text-[--theme-text-secondary]">
                    {history?.completed_at
                      ? new Date(history.completed_at).toLocaleString(
                        undefined,
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          second: "2-digit",
                        }
                      )
                      : "-"}
                  </TableCell>
                  <TableCell className="max-w-[350px]">
                    {history.usecases.map((usecase: any) => (
                      <>
                        <div className="flex justify-between mb-1 items-center border border-[#cccccc3b] rounded-lg p-2">
                          <p className="flex items-center gap-2">
                            {usecase.status === "COMPLETED" ? (
                              <IoCheckmarkCircleOutline
                                size={16}
                                className="text-green-500"
                              />
                            ) : (
                              <TbLoader size={16} className="text-[--theme-text-secondary]" />
                            )}
                            <span className="text-[--theme-text-secondary] text-[10px]">
                              {usecase.name}
                            </span>
                          </p>
                          {/* {usecase?.riskScore?.overallScore && ( */}
                          <p className="text-[--theme-text-secondary] text-[10px]">
                            {usecase?.riskScore?.overallScore?.toFixed(0)}
                          </p>
                          {/* )} */}
                        </div>
                      </>
                    ))}
                    {/* // .join(", ")} */}
                  </TableCell>
                  <TableCell className="text-right flex flex-col justify-center items-center gap-2">
                    {history.status === "COMPLETED" ? (
                      <button
                        className="text-[--theme-color] hover:underline"
                        onClick={() => {
                          router.push(
                            `/dashboard?sessionId=${history.sessionId
                            }&inputType=domain&searchQuery=${history.searchQuery
                            }&useCases=${history.usecases
                              .map((usecase: any) => usecase.usecaseId)
                              .join(",")}`
                          );
                        }}
                      >
                        View Results
                      </button>
                    ) : (
                      <span className="text-[--theme-text-secondary] mx-1">Running</span>
                    )}
                  </TableCell>
                  <TableCell className="w-[70px] ">
                    <span
                      onClick={() => {
                        deleteSearchHistory(history.sessionId);
                      }}
                      className="cursor-pointer flex justify-center items-center w-full h-full"
                    >
                      <MdOutlineDelete size={20} className="text-red-500" />
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </>
  );
};

export default SearchHistoryPage;
