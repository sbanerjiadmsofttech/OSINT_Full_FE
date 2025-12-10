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
import BreachDetailsModalContent from "@/components/dashboard/usecases/credential-exposure/BreachDetailsModalContent";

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

const BreachesByEmail = ({
  onBreachDataClick,
  sessionId,
}: {
  onBreachDataClick: (data: any) => void;
  sessionId: string | null;
}) => {
  // console.log(breachesByEmailData, "breachesByEmailData");

  const [breachesByEmailData, setBreachesByEmailData] = useState<any>([]);
  const [breachData, setBreachData] = useState<any>(null);
  const [breachDataOpen, setBreachDataOpen] = useState(false);

  const getBreachesByEmailData = async () => {
    try {
      const response = await fetch(
        "/api/dashboard/breaches-by-email?sessionId=" + sessionId
      );
      const data = await response.json();
      setBreachesByEmailData(data);
    } catch (error) {
      console.error(error, "Error fetching breaches by email data");
    }
  };

  const handleBreachDataClick = (data: any = {}) => {
    setBreachData(data);
    setBreachDataOpen(true);
  };

  const toggleBreachResolved = async (breach: any) => {
    // console.log("sessionId", sessionId);
    // console.log("breach", breach);
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sessionId,
        breachId: breach.breach_id,
        resolved: !breach.resolved,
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
    setBreachData(
      updatedData.find((item: any) => item.email === updatedBreach.email) ||
        null
    );
    setBreachDataOpen(true);
  };

  useEffect(() => {
    if (sessionId && sessionId !== "") {
      getBreachesByEmailData();
    }
  }, [sessionId]);
  return (
    <div className="p-[24px]">
      <h2 className="text-[24px] font-semibold text-[#fff]">
        Breaches by Email
      </h2>
      <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
        Breaches associated with the email
      </p>
      <Table
        className="w-full custom-table"
        containerClassName="max-h-[400px] overflow-y-auto mt-3"
      >
        <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">Email</TableHead>
            <TableHead className="w-[120px]">Count</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="">
          {breachesByEmailData?.map((account: any, index: number) => (
            <TableRow
              key={index}
              className={account.email === "MASKED_DATA" ? "masked" : ""}
            >
              <TableCell>
                <span
                  className="text-[#97BBF8] cursor-pointer"
                  onClick={() => handleBreachDataClick(account)}
                  //   onClick={() =>
                  //     handleBreachSourcesAnalysisClick({
                  //       source: source.source,
                  //       accounts: source.accounts,
                  //     })
                  //   }
                >
                  {account.email}
                </span>
              </TableCell>
              <TableCell>{account.breaches?.length || 0}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Dialog open={breachDataOpen} onOpenChange={setBreachDataOpen}>
        {breachData && (
          <DialogContent className="sm:max-w-[425px] custom-dialog">
            <DialogHeader>
              <DialogTitle>{breachData.email}</DialogTitle>
              <p className="text-2xl font-bold pt-1">
                {breachData.breaches.length}
              </p>
              <DialogDescription>
                Breaches associated with the email
              </DialogDescription>
            </DialogHeader>
            <BreachDetailsModalContent
              breachData={breachData}
              toggleBreachResolved={toggleBreachResolved}
            />
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
};

export default BreachesByEmail;
