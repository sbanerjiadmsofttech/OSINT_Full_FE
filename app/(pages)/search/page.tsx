"use client";
import React, { useEffect, useState } from "react";
import { FaBell, FaRegEnvelope, FaUser } from "react-icons/fa";
import { IoMdMoon } from "react-icons/io";
// import { FaUser } from "react-icons/fa";
import Image from "next/image";
import { signOut, useSession } from "next-auth/react";
import { LuLogOut } from "react-icons/lu";
// import { FaChartSimple } from "react-icons/fa6";
// import { FaCircleUser } from "react-icons/fa6";
// import { FaTags } from "react-icons/fa6";
// import { IoMdWarning } from "react-icons/io";
// import { FaHistory } from "react-icons/fa";
// import { IoIosHelpCircle } from "react-icons/io";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FiGlobe } from "react-icons/fi";
import { Checkbox } from "@/components/ui/checkbox";
// import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { showToast } from "@/components/customComponents/toast";
import {
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
  IoGlobeOutline,
} from "react-icons/io5";
import Link from "next/link";
import { TbLoader } from "react-icons/tb";
import { Span } from "next/dist/trace";
import { MdOutlineDelete } from "react-icons/md";

// const uniqueCategories = [
//   {
//     id: "cat1",
//     name: "Identity & Account Risks",
//     description:
//       "Identify and mitigate risks related to leaked credentials and exposed user accounts.",
//     active: true,
//     icon: "/icon/identity_theft.svg",
//   },
//   {
//     id: "cat2",
//     name: "Brand & Executive Protection",
//     description:
//       "Safeguard brand reputation and monitor executive-related threats online.",
//     active: true,
//     icon: "/icon/shield_exclaimation.svg",
//   },
//   {
//     id: "cat5",
//     name: "Threat & Attack Surface Mapping",
//     description:
//       "Visualize and track external threats and exposed infrastructure assets.",
//     active: true,
//     icon: "/icon/map_folded.svg",
//   },
//   {
//     id: "cat3",
//     name: "Acquisitions & Corporate Risk",
//     description:
//       "Assess digital exposure and regulatory risks during corporate events like mergers.",
//     active: false,
//     icon: "/icon/puzzle_piece.svg",
//   },
//   {
//     id: "cat4",
//     name: "Third-Party & Vendor Risk",
//     description:
//       "Monitor and benchmark cyber risks introduced by third-party vendors.",
//     active: false,
//     icon: "/icon/risk_analysis.svg",
//   },

//   {
//     id: "cat6",
//     name: "Insider & Emerging Threats",
//     description:
//       "Detect emerging and insider threats across the open, deep, and dark web.",
//     active: false,
//     icon: "/icon/exclaimation_circle.svg",
//   },
// ];

const useCasesList = [
  {
    id: "credential_exposure",
    name: "Credential Exposure & Identity Leakage",
    Investigates: "Leaked credentials in public dumps",
    Data: "Credentials, user mentions",
    "Scan Time": "Short",
    Risks: "Account takeover, identity theft",
    category: "Identity & Account Risks",
    icon: "/icon/identity_theft.svg",
    description:
      "Identify and mitigate risks related to leaked credentials and exposed user accounts.",
    active: true,
  },
  {
    id: "spoofed_domains",
    name: "Spoofed Domain & Brand Impersonation Risk",
    Investigates: "Look-alike domains, fake profiles, brand misuse",
    Data: "New domains, SSL certificates, app/store listings",
    "Scan Time": "Medium",
    Risks: "Phishing, fraud, brand damage",
    category: "Brand & Executive Protection",
    icon: "/icon/shield_exclaimation.svg",
    description:
      "Safeguard brand reputation and monitor executive-related threats online.",
    active: true,
  },
  {
    id: "threat_actor_infrastructure_mapping",
    name: "Threat Actor Infrastructure Mapping",
    Investigates: "Assets and infrastructure controlled by threat actors",
    Data: "Open ports, service banners, DNS/certificates",
    "Scan Time": "Long",
    Risks: "C2 discovery, attack staging, lateral exposure",
    category: "Threat & Attack Surface Mapping",
    icon: "/icon/map_folded.svg",
    description:
      "Visualize and track external threats and exposed infrastructure assets.",
    active: true,
  },
  {
    name: "High-Value Role Risk Alerts",
    Investigates: "Sensitive personnel threats",
    Data: "Mentions, exposed info",
    "Scan Time": "Medium",
    Risks: "Targeted attacks, impersonation",
    category: "Identity & Account Risks",
    icon: "/icon/shield_exclaimation.svg",
    description:
      "Identify and mitigate risks related to leaked credentials and exposed user accounts.",
    active: false,
  },
  {
    name: "Executive & VIP Brand Sentiment Monitoring",
    Investigates: "Negative sentiment and threats toward executives",
    Data: "Social posts, forums, dark-web mentions",
    "Scan Time": "Medium",
    Risks: "Harassment, doxxing, reputation harm",
    category: "Brand & Executive Protection",
    icon: "/icon/map_folded.svg",
    description:
      "Safeguard brand reputation and monitor executive-related threats online.",
    active: false,
  },

  {
    name: "Phishing Infrastructure Ecosystem Mapping",
    Investigates: "Phishing domains, kits, and hosting clusters",
    Data: "Passive DNS, subdomains, page templates",
    "Scan Time": "Medium",
    Risks: "Credential theft, malware delivery",
    category: "Threat & Attack Surface Mapping",
    icon: "/icon/map_folded.svg",
    description:
      "Visualize and track external threats and exposed infrastructure assets.",
    active: false,
  },
  {
    name: "M&A Digital Exposure Assessment",
    Investigates: "External exposure of merger/acquisition targets",
    Data: "Hosts, services, leaked data",
    "Scan Time": "Medium",
    Risks: "Inherited risk, regulatory findings",
    category: "Acquisitions & Corporate Risk",
    icon: "/icon/map_folded.svg",
    description:
      "Assess digital exposure and regulatory risks during corporate events like mergers.",
    active: false,
  },
  {
    name: "Regulatory Exposure Mapping",
    Investigates: "Exposed data that may violate regulations",
    Data: "PII, customer records, credentials",
    "Scan Time": "Short",
    Risks: "Fines, legal action, compliance gaps",
    category: "Acquisitions & Corporate Risk",
    icon: "/icon/map_folded.svg",
    description:
      "Assess digital exposure and regulatory risks during corporate events like mergers.",
    active: false,
  },
  {
    name: "Third-Party Risk Monitoring",
    Investigates: "Vendor exposure that could affect your business",
    Data: "Vendor assets, leaks, weaknesses",
    "Scan Time": "Medium",
    Risks: "Supply-chain compromise, outages",
    category: "Third-Party & Vendor Risk",
    icon: "/icon/map_folded.svg",
    description:
      "Monitor and benchmark cyber risks introduced by third-party vendors.",
    active: false,
  },
  {
    name: "Supply Chain Digital Exposure Benchmarking",
    Investigates: "Comparative exposure across vendors and partners",
    Data: "External footprint metrics, observed issues",
    "Scan Time": "Medium",
    Risks: "Concentrated supplier risk, dependency blind spots",
    category: "Third-Party & Vendor Risk",
    icon: "/icon/map_folded.svg",
    description:
      "Monitor and benchmark cyber risks introduced by third-party vendors.",
    active: false,
  },
  {
    name: "Insider Threat Mapping",
    Investigates: "Leaked internal data indicating insider activity",
    Data: "Paste sites, dark-web dumps, internal artifacts",
    "Scan Time": "Short",
    Risks: "Data exfiltration, sabotage",
    category: "Insider & Emerging Threats",
    icon: "/icon/map_folded.svg",
    description:
      "Detect emerging and insider threats across the open, deep, and dark web.",
    active: false,
  },
  {
    name: "Active Campaign Risk Alerts",
    Investigates: "Active threat campaigns in closed/underground channels",
    Data: "Dark-web chatter, Telegram posts",
    "Scan Time": "Short",
    Risks: "Rapidly evolving attacks, fraud",
    category: "Insider & Emerging Threats",
    icon: "/icon/map_folded.svg",
    description:
      "Detect emerging and insider threats across the open, deep, and dark web.",
    active: false,
  },
];

const SearchPage = () => {
  // const [category, setCategory] = useState<string>("");
  // const [usecase, setUsecase] = useState<string>("");
  const [selectedUsecases, setSelectedUsecases] = useState<string[]>([]);
  const [inputType, setInputType] = useState<string>("domain");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [useCasesList, setUseCasesList] = useState<any[]>([]);
  const [scanHistory, setScanHistory] = useState<any[]>([]);
  const { data: session } = useSession({ required: true });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const router = useRouter();
  const handleLogout = async () => {
    await signOut({ callbackUrl: "/login" });
  };

  const getScanHistory = async () => {
    try {
      const response = await fetch("/api/getScanHistory");
      const data = await response.json();
      if (response.ok) {
        setScanHistory(data?.data || []);
      } else {
        console.error(data.error);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getUseCases = async () => {
    try {
      const response = await fetch("/api/getUseCases");
      const data = await response.json();
      if (response.ok) {
        setUseCasesList(data?.data || []);
      } else {
        console.error(data.error);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const validateSearchQuery = () => {
    if (inputType === "domain") {
      const domainRegex = /^(?!:\/\/)([a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,}$/;
      return domainRegex.test(searchQuery.trim());
    } else if (inputType === "username") {
      return searchQuery.trim().length > 0 && searchQuery.includes("@");
    } else if (inputType === "email") {
      return searchQuery.trim().length > 0 && searchQuery.includes("@");
    }
    return false;
  };

  const startSearch = async () => {
    try {
      setIsLoading(true);
      if (!validateSearchQuery()) {
        showToast("Invalid search query", {
          type: "error",
          icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
        });
        return;
      }
      const payload = {
        searchQuery: searchQuery,
        searchType: inputType,
        useCases: selectedUsecases,
      };
      const response = await fetch("/api/startSearch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (response.ok) {
        showToast("Search started successfully", {
          type: "success",
          icon: (
            <IoCheckmarkCircleOutline className="text-2xl text-green-500" />
          ),
        });
        router.push(
          `/scanning?searchQuery=${searchQuery}&inputType=${inputType}&useCases=${selectedUsecases.join(
            ","
          )}&sessionId=${data.sessionMapperId}`
        );
      } else {
        showToast("Search failed", {
          type: "error",
          icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
        });
      }
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "Error starting search",
        {
          type: "error",
          icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
        }
      );
    } finally {
      setIsLoading(false);
    }
  };

  const deleteSearchHistory = async (sessionId: string) => {
    try {
      const response = await fetch("/api/deleteSearchHistory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId }),
      });
      const data = await response.json();
      if (response.ok) {
        console.log("data", data);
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
    console.log(session);
    if (session && session.user?.name) {
      getScanHistory();
      getUseCases();
    }
  }, [session?.user?.name]);

  useEffect(() => {
    const POLL_INTERVAL = 10000; // 10 seconds
    const intervalId = setInterval(() => {
      getScanHistory();
    }, POLL_INTERVAL);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="search-page">
      <Link href="/">
        <Image
          src="/icon/logo-dark.svg"
          alt="Login Image"
          width={100}
          height={40}
          className="logo-k2k"
        />
      </Link>
      {/* <div className="sidebar relative">
        <div className="sidebar-content">
          <Image
            src="/icon/logo-dark.svg"
            alt="logo"
            width={130}
            height={60}
            className="m-2"
          />
          <hr className="border-t border-[#b6b6b61a] my-6" />
          <ul className="sidebar-list">
            <li className="item">
              <FaChartSimple className="text-xl" /> Dashboard
            </li>
            <li className="item active">
              <FaCircleUser className="text-xl" /> Identity
            </li>
            <li className="item">
              <FaTags className="text-xl" /> Brand
            </li>
            <li className="item">
              <IoIosWarning className="text-xl" /> Insider Risk
            </li>
            <li className="item">
              <FaHistory className="text-xl" /> History
            </li>
            <li className="item">
              <IoIosHelpCircle className="text-xl" /> Help
            </li>
          </ul>
        </div>
      </div> */}
      <div className="main relative">
        <header className="header flex justify-between items-center">
          <h1></h1>
          <div className="flex items-center gap-4 px-5">
            <button>Dark Mode</button>
            <button className="text-xl text-[#A3A3A3] rounded-full p-2 border border-[#424242] bg-[#1D1F20]">
              <IoMdMoon />
            </button>
            <button className="text-xl text-[#A3A3A3] rounded-full p-2 border border-[#424242] bg-[#1D1F20]">
              <FaBell />
            </button>
            {session && session.user?.name && (
              <>
                <span className="text-lg pointer-events-none">
                  {session.user?.name}
                </span>
                <button
                  className="text-lg mr-3"
                  onClick={handleLogout}
                  title="Logout"
                >
                  <LuLogOut />
                </button>
              </>
            )}
            {/* <button className="text-xl bg-[#97BBF84D] rounded-full p-2 border border-[#97bbf8ad]">
              <FaUser color="#97BBF8" />
            </button> */}
          </div>
        </header>
        <div className="content flex-grow p-8">
          <div className="search-card-bg p-[40px]">
            <h1 className="main-heading">
              See What the Internet Knows About You
            </h1>
            {/* <p className="main-description">
              Choose the use case that aligns with your investigation goals
            </p> */}
            {/* {category.length === 0 && (
              <div className="grid grid-cols-3 gap-4 p-[40px] category-cards">
                <div className="col-span-3">
                  <h2 className="text-[20px] font-semibold">Select Category</h2>
                </div>
                {uniqueCategories.map((catag) => (
                  <div
                    className="card"
                    key={catag.id}
                    onClick={() => setCategory(catag.name)}
                  >
                    <div className="flex justify-between items-center gap-3">
                      <div className="flex justify-center items-center w-[40px] h-[40px] bg-[#FFFFFF1A] rounded-full">
                        <Image
                          src={catag.icon}
                          alt="identity"
                          width={20}
                          height={20}
                          className="mb-1"
                        />
                      </div>
                      <h4>
                        <span>{catag.name}</span>
                      </h4>
                    </div>
                    <p>{catag.description}</p>
                  </div>
                ))}
              </div>
            )} */}

            {/* {category && category.length > 0 && (
              <div className="grid grid-cols-3 gap-4 p-[40px] pt-0 usecase-cards">
                <div className="col-span-3">
                  <span
                    className="text-sm text-[#5D93ED] flex items-center gap-2 cursor-pointer"
                    onClick={() => {
                      setCategory("");
                      setUsecase("");
                    }}
                  >
                    <FaArrowLeft /> Change Category
                  </span>
                  <h2 className="text-[20px] font-semibold">Select Usecase</h2>{" "}
                </div>
                {useCasesList
                  .filter((useCase) => useCase.category === category)
                  .map((useCase) => (
                    <div
                      className="card"
                      key={useCase.name}
                      onClick={() => setUsecase(useCase.name)}
                    >
                      <h4>
                        <span>{useCase.name}</span>
                      </h4>
                      <p>
                        Investigates:
                        <span className="text-white max-w-[220px] text-right">
                          {useCase.Investigates}
                        </span>
                      </p>
                      <p>
                        Data:
                        <span className="text-white">{useCase.Data}</span>
                      </p>
                      <p>
                        Scan Time:
                        <span className="text-green-500 border bg-green-500/20 border-green-500/50 rounded-full px-3 py-1">
                          {useCase["Scan Time"]}
                        </span>
                      </p>
                      <p>
                        Risks:
                        <span className="text-white">{useCase.Risks}</span>
                      </p>
                    </div>
                  ))}
              </div>
            )} */}

            {/* {usecase && usecase.length > 0 && (
              <div className="search-input-bg m-8">
                <div className="flex justify-between items-center gap-3">
                  <div className="flex justify-center items-center w-[48px] h-[48px] bg-[#FFFFFF1A] rounded-full">
                    <Image
                      src={
                        uniqueCategories.find((cat) => cat.name === category)
                          ?.icon || ""
                      }
                      alt="identity"
                      width={23}
                      height={23}
                      className="mb-1"
                    />
                  </div>
                  <h4>
                    <span>
                      {
                        useCasesList.find((useCase) => useCase.name === usecase)
                          ?.name
                      }
                    </span>
                  </h4>
                </div>
                <p>
                  {
                    useCasesList.find((useCase) => useCase.name === usecase)
                      ?.Investigates
                  }
                </p>
                <div className="flex justify-between items-center gap-3 mt-5">
                  <Select
                    defaultValue=""
                    onValueChange={(value) => setInputType(value)}
                  >
                    <SelectTrigger className="[&>span]:flex [&>span]:items-center [&>span]:gap-3 [&>span_svg]:shrink-0  w-[200px] outline-none border border-[#424242] h-full py-3 px-5 bg-black/20 rounded-full">
                      <SelectValue placeholder="Select Input" />
                    </SelectTrigger>
                    <SelectContent className="[&_*[role=option]>span>svg]:shrink-0  [&_*[role=option]>span]:end-2 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-3 [&_*[role=option]]:pe-8 [&_*[role=option]]:ps-2 bg-[#181818] text-white border border-[#424242] rounded-lg">
                      <SelectItem value="domain" className="px-5">
                        <FiGlobe size={13} aria-hidden="true" />
                        <span className="truncate">Domain</span>
                      </SelectItem>
                      <SelectItem value="username" disabled className="px-5">
                        <FaUser size={13} aria-hidden="true" />
                        <span className="truncate">Username</span>
                      </SelectItem>
                      <SelectItem value="email" disabled className="px-5">
                        <FaRegEnvelope size={13} aria-hidden="true" />
                        <span className="truncate">Email</span>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <input
                    type="text"
                    placeholder="Enter Domain"
                    className="search-input"
                  />
                  <button className="search-btn">Search</button>
                </div>
              </div>
            )} */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-[40px] category-cards">
              <div className="col-span-1 md:col-span-2 lg:col-span-3">
                <h2 className="text-[20px] font-semibold text-center text-[#ffffff8c]">
                  Select the most relevant{" "}
                  <span className="text-[#ffffff] font-semibold">
                    Use Cases
                  </span>{" "}
                  to tailor your OSINT analysis
                </h2>
              </div>
              {useCasesList.map((usecase) => (
                <div
                  className={`card ${
                    usecase.status === "ACTIVE" ? "" : "inactive"
                  } ${selectedUsecases.includes(usecase.id) ? "selected" : ""}`}
                  key={usecase.id}
                  onClick={() => {
                    if (selectedUsecases.includes(usecase.id)) {
                      setSelectedUsecases(
                        selectedUsecases.filter((id) => id !== usecase.id)
                      );
                    } else {
                      setSelectedUsecases([...selectedUsecases, usecase.id]);
                    }
                  }}
                >
                  <div className="flex justify-between items-center gap-3">
                    <div>
                      <Checkbox
                        id={usecase.id}
                        className="w-5 h-5 border-white data-[state=checked]:border-slate-100 data-[state=checked]:bg-slate-100 data-[state=checked]:text-black dark:data-[state=checked]:border-slate-100 dark:data-[state=checked]:bg-slate-100"
                        checked={selectedUsecases.includes(usecase.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedUsecases([
                              ...selectedUsecases,
                              usecase.id,
                            ]);
                          } else {
                            setSelectedUsecases(
                              selectedUsecases.filter((id) => id !== usecase.id)
                            );
                          }
                        }}
                      />
                    </div>
                    <div className="flex justify-center items-center w-[40px] h-[40px] bg-[#FFFFFF1A] rounded-full">
                      <Image
                        src={usecase.icon}
                        alt="identity"
                        width={20}
                        height={20}
                        className="mb-1"
                      />
                    </div>
                    <h4>
                      <span>{usecase.name}</span>
                    </h4>
                  </div>
                  <p>{usecase.description}</p>
                </div>
              ))}
            </div>
            {selectedUsecases.length > 0 && (
              <div className="search-input-bg m-8">
                <div className="flex justify-between items-center gap-3">
                  <div className="flex justify-center items-center w-[48px] h-[48px] bg-[#FFFFFF1A] rounded-full">
                    <Image
                      src="/icon/globe-search.svg"
                      alt="identity"
                      width={23}
                      height={23}
                      className="mb-1"
                    />
                  </div>
                  <h4>
                    <span className="text-[#ffffff94]">
                      Selected Use Cases:
                    </span>
                    {useCasesList.map((useCase) =>
                      selectedUsecases.includes(useCase.id) ? (
                        <span
                          key={useCase.id}
                          className="bg-[#ffffff1a] rounded-full px-2 py-1 text-[12px] text-[#ffffff] mx-1"
                        >
                          {useCase.name}
                        </span>
                      ) : null
                    )}
                  </h4>
                </div>
                {/* <p>
                {
                  useCasesList.find((useCase) => useCase.name === usecase)
                    ?.Investigates
                }
              </p> */}
                <div className="flex justify-between items-center gap-3 mt-5">
                  <Select
                    defaultValue="domain"
                    onValueChange={(value) => setInputType(value)}
                  >
                    <SelectTrigger className="[&>span]:flex [&>span]:items-center [&>span]:gap-3 [&>span_svg]:shrink-0  w-[200px] outline-none border border-[#424242] h-full py-3 px-5 bg-black/20 rounded-full">
                      <SelectValue placeholder="Select Input" />
                    </SelectTrigger>
                    <SelectContent className="[&_*[role=option]>span>svg]:shrink-0  [&_*[role=option]>span]:end-2 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-3 [&_*[role=option]]:pe-8 [&_*[role=option]]:ps-2 bg-[#181818] text-white border border-[#424242] rounded-lg">
                      <SelectItem value="domain" className="px-5">
                        <FiGlobe size={13} aria-hidden="true" />
                        <span className="truncate">Domain</span>
                      </SelectItem>
                      <SelectItem value="username" disabled className="px-5">
                        <FaUser size={13} aria-hidden="true" />
                        <span className="truncate">Username</span>
                      </SelectItem>
                      <SelectItem value="email" disabled className="px-5">
                        <FaRegEnvelope size={13} aria-hidden="true" />
                        <span className="truncate">Email</span>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <input
                    type="text"
                    placeholder={`Enter ${
                      inputType === "domain"
                        ? "Domain in format example.com"
                        : inputType === "username"
                        ? "Username in format example"
                        : "Email in format example@example.com"
                    }`}
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    disabled={isLoading}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        startSearch();
                      }
                    }}
                  />
                  <button
                    className="search-btn"
                    onClick={startSearch}
                    disabled={isLoading}
                  >
                    Search
                  </button>
                </div>
              </div>
            )}
            <div className="search-history">
              <h2>Search History</h2>
              {/* {
    "searchQuery": "sclowy.com",
    "sessionId": "2adeb6a910a04f35862404296b7e1130",
    "usecases": [
        {
            "name": "Scanning sclowy.com for credential_exposure",
            "status": "COMPLETED",
            "completed_at": "2025-10-31T04:39:49.160002",
            "description": null
        },
        {
            "name": "Scanning sclowy.com for infrastructure",
            "status": "COMPLETED",
            "completed_at": "2025-10-31T04:43:08.996542",
            "description": null
        },
        {
            "name": "Scanning sclowy.com for spoofed_domains",
            "status": "COMPLETED",
            "completed_at": "2025-10-31T04:42:34.589122",
            "description": null
        }
    ],
    "status": "COMPLETED",
    "completed_at": "2025-10-31T04:43:08.996542"
} */}
              <Table className="w-full custom-table mt-5 history">
                <TableCaption>A list of your recent scans.</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[120px]">Search Query</TableHead>
                    <TableHead className="w-[120px]">Status</TableHead>
                    <TableHead className="">Completed</TableHead>
                    <TableHead className="w-[350px] ">
                      <p className="flex w-full justify-between items-center gap-2">
                        <span>Use Cases</span>
                        <span>Risk Score</span>
                      </p>
                    </TableHead>
                    <TableHead className="w-[100px]">Results</TableHead>
                    <TableHead className="w-[70px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scanHistory.map((history) => (
                    <TableRow key={history.sessionId} className="py-2">
                      <TableCell className="font-medium text-white">
                        {history.searchQuery}
                      </TableCell>
                      <TableCell className="w-[120px]">
                        {history.status === "COMPLETED" ? (
                          <span className="text-green-500">Completed</span>
                        ) : (
                          <span className="text-yellow-500">Running</span>
                        )}
                      </TableCell>
                      <TableCell className="w-[200px]">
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
                                  <TbLoader
                                    size={16}
                                    className="text-slate-300"
                                  />
                                )}
                                <span className="text-white/80 text-[10px]">
                                  {usecase.name}
                                </span>
                              </p>
                              {usecase?.riskScore?.overallScore && (
                                <p className="text-white/80 text-[10px]">
                                  {usecase?.riskScore?.overallScore}
                                </p>
                              )}
                            </div>
                          </>
                        ))}
                        {/* // .join(", ")} */}
                      </TableCell>
                      <TableCell className="text-right flex justify-between items-center gap-2">
                        {history.status === "COMPLETED" ? (
                          <button
                            className="text-blue-400 hover:underline"
                            onClick={() => {
                              router.push(
                                `/dashboard?sessionId=${
                                  history.sessionId
                                }&inputType=domain&searchQuery=${
                                  history.searchQuery
                                }&useCases=${history.usecases
                                  .map((usecase: any) => usecase.usecaseId)
                                  .join(",")}`
                              );
                            }}
                          >
                            View Results
                          </button>
                        ) : (
                          <span className="text-slate-400 mx-1">Running</span>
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
