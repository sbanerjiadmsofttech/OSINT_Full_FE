"use client";
import React, { Suspense, useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const tableMockData = [
  {
    "Email Address": "Account 1",
    Password: "Password 1",
    "Password Hash": "Password 1 Hash",
    "Account Type": "Account Type",
    Address: "Address",
    "Date of Birth": "Date of Birth",
    "Phone Number": "Phone Number",
    "Date of Birth": "Date of Birth",
  },
  {
    "Email Address": "Account 1",
    Password: "Password 1",
    "Password Hash": "Password 1 Hash",
    "Account Type": "Account Type",
    Address: "Address",
    "Date of Birth": "Date of Birth",
    "Phone Number": "Phone Number",
    "Date of Birth": "Date of Birth",
  },
  {
    "Email Address": "Account 1",
    Password: "Password 1",
    "Password Hash": "Password 1 Hash",
    "Account Type": "Account Type",
    Address: "Address",
    "Date of Birth": "Date of Birth",
    "Phone Number": "Phone Number",
    "Date of Birth": "Date of Birth",
  },
  {
    "Email Address": "Account 1",
    Password: "Password 1",
    "Password Hash": "Password 1 Hash",
    "Account Type": "Account Type",
    Address: "Address",
    "Date of Birth": "Date of Birth",
    "Phone Number": "Phone Number",
    "Date of Birth": "Date of Birth",
  },
  {
    "Email Address": "Account 1",
    Password: "Password 1",
    "Password Hash": "Password 1 Hash",
    "Account Type": "Account Type",
    Address: "Address",
    "Date of Birth": "Date of Birth",
    "Phone Number": "Phone Number",
    "Date of Birth": "Date of Birth",
  },
  {
    "Email Address": "Account 1",
    Password: "Password 1",
    "Password Hash": "Password 1 Hash",
    "Account Type": "Account Type",
    Address: "Address",
    "Date of Birth": "Date of Birth",
    "Phone Number": "Phone Number",
    "Date of Birth": "Date of Birth",
  },
];

const Results = () => {
  const [report, setReport] = useState(null);
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("sessionId");
  const titleDomain = searchParams.get("searchQuery");
  const [tabValue, setTabValue] = useState("dashboard");

  const fetchReport = async () => {
    try {
      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ sessionId: sessionId }),
      };
      const response = await fetch("/api/fetchReport", options);
      if (response.ok) {
        const data = await response.json();
        console.log(data.data);
        setReport(data.data);
      } else {
        console.log(response);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (sessionId) {
      fetchReport();
    }
  }, [sessionId]);

  return (
    <main className="bg-results pdf-report">
      <div className="flex flex-col min-h-screen pb-16 pdf-page">
        <header className="flex flex-col justify-center items-center break-after-page min-h-[600px] gap-4">
          <Image
            src="/img/k2k-labs-logo-dark.svg"
            alt="logo"
            width={200}
            height={100}
            className=""
          />
          <h1 className="text-2xl font-bold text-center text-black/90">
            OSINT Summary Report :{" "}
            <span className="text-blue-500">{titleDomain}</span>
          </h1>
          <p className="text-sm text-gray-500">
            Generated on:{" "}
            {new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </header>

        {/* <header
          style={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
          }}
        >
          <img
            src="https://osint-dev-new.vercel.app/img/k2k-labs-logo-dark.svg"
            alt="logo"
            width={100}
            height={60}
            className=""
          />
        </header> */}
        <section className="grid grid-cols-6 gap-4">
          Test Header and Footer
        </section>
        {/* {dashboard ? (
          <>
            <section className="grid grid-cols-6 gap-4 ">
              <Card className="col-span-6 bg-white shadow-none border-none">
                <CardHeader>
                  <CardTitle className="text-xl font-bold">
                    Test Title
                  </CardTitle>
                  <CardDescription className="text-base font-medium">
                    Test Description
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-4 break-after-page">
                  Test Content
                </CardContent>
              </Card>
              {Array.from({ length: 4 }).map((item, index) => (
                <Card
                  key={index}
                  className="col-span-2 bg-white cursor-pointer border border-slate-300 shadow-none"
                  //   onClick={() =>
                  //     item.title === "Spoofed Domains"
                  //       ? setTabValue("domain-intel")
                  //       : item.title === "Exposed Accounts"
                  //       ? setTabValue("exposed-accounts")
                  //       : item.title === "Exposed Subdomains"
                  //       ? setTabValue("technical")
                  //       : setTabValue("dashboard")
                  //   }
                >
                  <Link
                    href={`#${item.id}`}
                    className="flex flex-col gap-2 p-4 py-5"
                  >
                    test kpi
                  </Link>
                </Card>
              ))}
            </section>
            {dashboard?.data && (
              <section className="mt-4">
                <div className="grid grid-cols-2 gap-4 w-full ">
                  <Card className="col-span-2 md:col-span-2 lg:col-span-2 p-4 break-after-page shadow-none border-none">
                    <CardHeader className="">
                      <h3 className="text-xl font-bold">
                        {dashboard?.data?.dashboard?.spoofedDomainTypes?.header}
                      </h3>
                      <p className="text-base text-gray-500">
                        {
                          dashboard?.data?.dashboard?.spoofedDomainTypes
                            ?.description
                        }
                      </p>
                    </CardHeader>
                    <CardContent>
                      <BarChartComponent
                        title="Spofed Domain Types"
                        data={dashboard?.data?.dashboard?.spoofedDomainTypes?.data.map(
                          (item) => ({
                            label: item.Title,
                            value: item.Value,
                          }),
                        )}
                        openSheet={() => {}}
                      />
                      <div className="mt-4">
                        <h4 className="text-lg font-semibold">
                          Common Impersonation Techniques Found:
                        </h4>
                        <ul className="list-none list-inside text-sm">
                          <li>
                            <strong>Addition/Omission:</strong> Adding or
                            removing a single letter, a common typo.
                          </li>
                          <li>
                            <strong>Homoglyph:</strong> Replacing characters
                            with visually similar ones (e.g., &apos;o&apos; with
                            &apos;0&apos;).
                          </li>
                          <li>
                            <strong>Insertion:</strong> Adding an extra
                            character to the name.
                          </li>
                          <li>
                            <strong>Replacement:</strong> Swapping one character
                            for another.
                          </li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="col-span-2 md:col-span-2 lg:col-span-2 p-4 break-after-page shadow-none border-none">
                    <CardHeader className="">
                      <h3 className="text-xl font-bold">
                        {
                          dashboard?.data?.dashboard?.topDataBreachSources
                            ?.header
                        }
                      </h3>
                      <p className="text-base text-gray-500">
                        {
                          dashboard?.data?.dashboard?.topDataBreachSources
                            ?.description
                        }
                      </p>
                    </CardHeader>
                    <CardContent>
                      <PieChartComponent
                        title="Breaches"
                        openSheet={() => {}}
                        data={dashboard?.data?.dashboard?.topDataBreachSources?.data.map(
                          (item) => ({
                            label: item.Title,
                            value: item.Value,
                          }),
                        )}
                      />
                    </CardContent>
                  </Card>
                  <Card className="col-span-2 md:col-span-2 lg:col-span-2 p-4 break-after-page shadow-none border-none">
                    <CardHeader className="">
                      <h3 className="text-xl font-bold">
                        Domain URL Reputation
                      </h3>
                      <p className="text-base text-gray-500">
                        {
                          dashboard?.data?.dashboard?.domainReputationAnalysis
                            ?.description
                        }
                      </p>
                    </CardHeader>
                    <CardContent>
                      <PieChartComponent
                        title="Security Vendors"
                        data={dashboard?.data?.dashboard?.domainReputationAnalysis?.data.map(
                          (item) => ({
                            label: item.Title,
                            value: item.Value,
                          }),
                        )}
                        openSheet={() => {}}
                      />
                    </CardContent>
                  </Card>
                </div>
                <div
                  className="grid grid-cols-2 gap-4 w-full landscape break-after-page scroll-x"
                  id="exposedAccounts"
                >
                  <Card className="col-span-2 md:col-span-2 lg:col-span-2 p-4 shadow-none border-none">
                    <CardContent className="">
                      <h3 className="text-xl font-bold mb-2">
                        Sample of Exposed Accounts in Breaches
                      </h3>
                      <p className="text-base text-gray-500 mb-4">
                        {
                          dashboard?.data?.exposedAccounts
                            ?.sampleExposedAccounts?.description
                        }
                      </p>
                      
                      <Table>
                        <TableHeader>
                          <TableRow className="text-[10px]">
                            <TableHead>Address</TableHead>
                            <TableHead>Company</TableHead>
                            <TableHead>Database Name</TableHead>
                            <TableHead>Dob</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Id</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Phone</TableHead>
                            <TableHead>Url</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {dashboard?.data?.exposedAccounts?.sampleExposedAccounts?.data?.map(
                            (item, index) => (
                              <TableRow key={index} className="text-[10px]">
                                <TableCell>{item["Address"] || "-"}</TableCell>
                                <TableCell>{item["Company"] || "-"}</TableCell>
                                <TableCell>
                                  {item["Database Name"] || "-"}
                                </TableCell>
                                <TableCell>{item["Dob"] || "-"}</TableCell>
                                <TableCell>{item["Email"] || "-"}</TableCell>
                                <TableCell>{item["Id"] || "-"}</TableCell>
                                <TableCell>{item["Name"] || "-"}</TableCell>
                                <TableCell>{item["Phone"] || "-"}</TableCell>
                                <TableCell>{item["Url"] || "-"}</TableCell>
                              </TableRow>
                            ),
                          )}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </div>
                <div
                  className="grid grid-cols-2 gap-4 w-full "
                  id="spoofedDomains"
                >
                  <Card className="col-span-2 md:col-span-2 lg:col-span-2 p-4 break-after-page shadow-none border-none">
                    <CardHeader className="">
                      <h3 className="text-xl font-bold mb-2">
                        Sample of Potentially Spoofed Domains
                      </h3>
                      <p className="text-base text-gray-500">test</p>
                    </CardHeader>
                    <CardContent>
                      <Table className="w-full ">
                        <TableHeader>
                          <TableRow className="text-[11px]">
                            <TableHead>Dns A</TableHead>
                            <TableHead>Dns Aaaa</TableHead>
                            <TableHead>Dns Mx</TableHead>
                            <TableHead>Dns Ns</TableHead>
                            <TableHead>Domain</TableHead>
                            <TableHead>Fuzzer</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {dashboard?.data?.domainIntel?.samplePotentiallySpoofedDomains?.data.map(
                            (item, index) => (
                              <TableRow key={index} className="text-[11px]">
                                <TableCell>{item["Dns A"] || "-"}</TableCell>
                                <TableCell>{item["Dns Aaaa"] || "-"}</TableCell>
                                <TableCell>{item["Dns Mx"] || "-"}</TableCell>
                                <TableCell>{item["Dns Ns"] || "-"}</TableCell>
                                <TableCell>{item["Domain"]}</TableCell>
                                <TableCell>{item["Fuzzer"] || "-"}</TableCell>
                              </TableRow>
                            ),
                          )}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                  <Card className="col-span-2 md:col-span-2 lg:col-span-2 p-4 break-after-page shadow-none border-none">
                    <CardHeader className="">
                      <h3 className="text-xl font-bold mb-2">
                        Domain Popularity & Reach
                      </h3>
                      <p className="text-base text-gray-500">
                        {
                          dashboard?.data?.domainIntel?.domainPopularityReach
                            ?.description
                        }
                      </p>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Rank</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {dashboard?.data?.domainIntel?.domainPopularityReach?.data.map(
                            (item, index) => (
                              <TableRow key={index}>
                                <TableCell>{item.Title}</TableCell>
                                <TableCell>{item.Description}</TableCell>
                                <TableCell className="blur-[8px] pointer-events-none">
                                  #234,345
                                </TableCell>
                              </TableRow>
                            ),
                          )}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </div>
                <div
                  className="grid grid-cols-2 gap-4 w-full break-after-page"
                  id="exposedSubdomains"
                >
                  <Card className="col-span-2 md:col-span-2 lg:col-span-2 p-4 shadow-none border-none">
                    <CardHeader className="">
                      <h3 className="text-xl font-bold mb-2">
                        Sample of Exposed Subdomains
                      </h3>
                      <p className="text-base text-gray-500">
                        {
                          dashboard?.data?.technical?.sampleExposedSubdomains
                            ?.description
                        }
                      </p>
                    </CardHeader>
                    <CardContent>
                      <DynamicTable
                        data={
                          dashboard?.data?.technical?.sampleExposedSubdomains
                            ?.data
                        }
                      />
                    </CardContent>
                  </Card>
                </div>
              </section>
            )}
          </>
        ) : (
          <div>Loading...</div>
        )} */}
      </div>
    </main>
  );
};

const Page = () => {
  return (
    <Suspense>
      <Results />
    </Suspense>
  );
};

export default Page;
