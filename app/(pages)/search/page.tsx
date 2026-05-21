"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { FaBell, FaRegEnvelope, FaUser } from "react-icons/fa";
import { IoMdMoon } from "react-icons/io";
import Image from "next/image";
import { signOut, useSession } from "next-auth/react";
import { LuIdCard, LuLogOut } from "react-icons/lu";
import "./searchStyles.css";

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
import { TbLoader, TbShieldCog } from "react-icons/tb";
import { Span } from "next/dist/trace";
import { MdOutlineDelete } from "react-icons/md";
import ClassicLoader from "@/components/loader";
import UpgradeToPremiumBtn from "@/components/customComponents/UpgradeToPremiumBtn";
import { IdCard } from "lucide-react";
import { CalendarClock, CircleAlert, Globe, Zap } from "lucide-react";
import { DropdownMenu, DropdownMenuLabel, DropdownMenuContent, DropdownMenuGroup, DropdownMenuTrigger, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import Header from "@/components/search/layout/Header";
import { useTheme } from "next-themes";
import SearchHistory from "@/components/search/SearchHistory";
import ScheduleSearchModal from "@/components/search/ScheduleSearchModal";
import { partitionScanHistory } from "@/lib/scan-history-utils";
import {
  formatDomain,
  sanitizeDomainInput,
  isValidDomain,
  validateSearchQuery,
} from "@/lib/domain-utils";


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

const COMMON_TLDS = [".com", ".org", ".net", ".io", ".co", ".ai", ".dev", ".in"];
const isProbablyDomainCandidate = (value: string) => /^[a-z0-9-]+(\.[a-z0-9-]+)*$/i.test(value);
type DomainLiveStatus = "checking" | "live" | "not_live" | "unknown";

const SearchPage = () => {
  // const [category, setCategory] = useState<string>("");
  // const [usecase, setUsecase] = useState<string>("");
  const [selectedUsecases, setSelectedUsecases] = useState<string[]>([]);
  const [inputType, setInputType] = useState<string>("domain");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [useCasesList, setUseCasesList] = useState<any[]>([]);
  const [instantScans, setInstantScans] = useState<any[]>([]);
  const [scheduledScans, setScheduledScans] = useState<any[]>([]);
  const { data: session } = useSession({ required: true });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [historyLoading, setHistoryLoading] = useState<boolean>(true);
  const [freeLimitExceeded, setFreeLimitExceeded] = useState<boolean>(false);
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState<number>(-1);
  const [suggestionLiveStatus, setSuggestionLiveStatus] = useState<Record<string, DomainLiveStatus>>({});
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState<string>("");
  const [scheduleModalOpen, setScheduleModalOpen] = useState<boolean>(false);
  const [searchMode, setSearchMode] = useState<"now" | "schedule">("now");
  const suggestionContainerRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const router = useRouter();

  const historyDomainSuggestions = useMemo(() => {
    const extracted = new Set<string>();
    [...instantScans, ...scheduledScans].forEach((item) => {
      const possibleValues = [item?.searchQuery, item?.query, item?.domain, item?.target];
      possibleValues.forEach((candidate) => {
        if (typeof candidate === "string") {
          const sanitized = sanitizeDomainInput(candidate);
          if (isValidDomain(sanitized)) {
            extracted.add(sanitized);
          }
        }
      });
    });
    return Array.from(extracted);
  }, [instantScans, scheduledScans]);

  const domainSuggestions = useMemo(() => {
    if (inputType !== "domain") return [];
    const value = sanitizeDomainInput(debouncedSearchQuery);
    if (!value || !isProbablyDomainCandidate(value)) return [];

    const suggestions = new Set<string>();
    const hasDot = value.includes(".");

    if (hasDot && isValidDomain(value)) {
      suggestions.add(value);
    }

    if (!hasDot) {
      COMMON_TLDS.forEach((tld) => suggestions.add(`${value}${tld}`));
    }

    historyDomainSuggestions.forEach((domain) => {
      if (domain.startsWith(value)) {
        suggestions.add(domain);
      }
    });
    return Array.from(suggestions).slice(0, 8);
  }, [debouncedSearchQuery, historyDomainSuggestions, inputType]);


  const getScanHistory = async () => {
    try {
      const [historyRes, scheduledRes] = await Promise.all([
        fetch("/api/getScanHistory"),
        fetch("/api/getScheduledScans"),
      ]);

      const historyData = await historyRes.json();
      let scheduledList: any[] = [];

      if (scheduledRes.ok) {
        const scheduledData = await scheduledRes.json();
        scheduledList = scheduledData?.data ?? [];
      }

      if (historyRes.ok) {
        const all = historyData?.data ?? [];
        const { instant, scheduled: fromHistory } = partitionScanHistory(all);
        setInstantScans(instant);
        setScheduledScans(
          scheduledList.length > 0 ? scheduledList : fromHistory
        );
      } else {
        console.error(historyData.error);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setHistoryLoading(false);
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

  const startSearch = async () => {
    try {
      setIsLoading(true);
      const formattedQuery = formatDomain(searchQuery);
      const { valid, message } = validateSearchQuery(formattedQuery, inputType);
      if (!valid) {
        showToast(message, {
          type: "custom",
          jsx: <div className="flex justify-center items-center w-[250px]">{message}</div>,
          icon: null,
        });
        return;
      }
      const payload = {
        searchQuery: formattedQuery,
        searchType: inputType,
        useCases: selectedUsecases,
      };
      console.log("payload", payload);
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

  const cancelScheduledScan = async (scheduledTaskId: string) => {
    // console.log("scheduledTaskId", scheduledTaskId);
    try {
      const response = await fetch("/api/cancelScheduledScan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scheduledTaskId }),
      });
      const data = await response.json();
      if (response.ok) {
        console.log("data", data);
        getScanHistory();
        showToast("Scheduled scan cancelled successfully", {
          type: "success",
          icon: (
            <IoCheckmarkCircleOutline className="text-2xl text-green-500" />
          ),
        });
      } else {
        showToast("Failed to cancel scheduled scan", {
          type: "error",
          icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
        });
      }
    } catch (error) {
      showToast("Error cancelling scheduled scan", {
        type: "error",
        icon: <IoCloseCircleOutline className="text-2xl text-red-500" />,
      });
    }
  };

  useEffect(() => {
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

  useEffect(() => {
    if (session && session.user?.userType === 0 && instantScans.length >= 3) {
      setFreeLimitExceeded(true)
    }
  }, [session, instantScans]);

  const handleInputTypeChange = (value: string) => {
    setInputType(value);
    setSearchQuery("");
    setShowSuggestions(false);
    setActiveSuggestionIndex(-1);
    // if (value === "domain") {
    //   setSearchQuery("");
    // }
    // if (value === "email") {
    //   setSearchQuery("jan.zarzycki@sclowy.com");
    //   setSelectedUsecases(["credential_exposure"]);
    // }
    // const usecases = selectedUsecases.filter((usecase) => {
    //   usecase.id === "credential_exposure";
    // });
    // setSelectedUsecases(usecases.map((usecase) => usecase.id));
  };


  const handleSuggestionSelect = (domain: string) => {
    setSearchQuery(domain);
    setShowSuggestions(false);
    setActiveSuggestionIndex(-1);
  };

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      if (!suggestionContainerRef.current) return;
      if (!suggestionContainerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", onDocumentClick);
    return () => document.removeEventListener("mousedown", onDocumentClick);
  }, []);

  useEffect(() => {
    if (!showSuggestions) {
      setActiveSuggestionIndex(-1);
    }
  }, [showSuggestions]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 1000);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (!showSuggestions || inputType !== "domain" || domainSuggestions.length === 0) return;

    let isCancelled = false;

    const runChecks = async () => {
      const unresolvedDomains = domainSuggestions.filter(
        (domain) => suggestionLiveStatus[domain] === undefined
      );

      if (unresolvedDomains.length === 0) return;

      setSuggestionLiveStatus((prev) => {
        const next = { ...prev };
        unresolvedDomains.forEach((domain) => {
          next[domain] = "checking";
        });
        return next;
      });

      await Promise.all(
        unresolvedDomains.map(async (domain) => {
          try {
            const response = await fetch("/api/checkDomainLive", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ domain }),
            });
            const data = await response.json();
            if (isCancelled) return;

            setSuggestionLiveStatus((prev) => ({
              ...prev,
              [domain]:
                response.ok && typeof data?.isLive === "boolean"
                  ? data.isLive
                    ? "live"
                    : "not_live"
                  : "unknown",
            }));
          } catch {
            if (isCancelled) return;
            setSuggestionLiveStatus((prev) => ({ ...prev, [domain]: "unknown" }));
          }
        })
      );
    };

    void runChecks();

    return () => {
      isCancelled = true;
    };
  }, [domainSuggestions, inputType, showSuggestions]);

  return (
    <div className="search-page">

      <div className="main relative">
        <Header view="search" />
        <div className="content flex-grow p-8">
          <div className="search-card-bg p-[40px]">

            <h1 className={`main-heading ${resolvedTheme === "dark" ? "dark" : resolvedTheme === "light" ? "light" : "dark"}`}>
              See What the Internet Knows About You
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-[40px] category-cards">
              <div className="col-span-1 md:col-span-2 lg:col-span-3">
                <h2 className="text-[20px] font-semibold text-center text-[var(--theme-text-secondary)]">
                  Select the most relevant{" "}
                  <span className="text-[var(--theme-text)] font-semibold">
                    Use Cases
                  </span>{" "}
                  to tailor your OSINT analysis
                </h2>
              </div>
              {useCasesList.map((usecase, index) => (
                <div
                  className={`card ${usecase.status === "ACTIVE" ? "" : "inactive"
                    } ${selectedUsecases.includes(usecase.id) ? "selected" : ""}`}
                  key={index}
                  // disabled={usecase.id === "credential_exposure" && inputType !== "email"}
                  onClick={() => {
                    if (
                      usecase.id !== "credential_exposure" &&
                      inputType === "email"
                    ) {
                      showToast(
                        "For email input type, only credential exposure use case is allowed",
                        {
                          type: "custom",
                          icon: null,
                          jsx: (
                            <div className="flex justify-center items-center w-[250px]">
                              Only Credential Exposure use case is allowed for
                              Email
                            </div>
                          ),
                        }
                      );
                      return;
                    }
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
                    {/* <div>
                      <Checkbox
                        id={usecase.id}
                        className="w-5 h-5 border-black data-[state=checked]:border-black data-[state=checked]:bg-black data-[state=checked]:text-white dark:border-white dark:data-[state=checked]:border-slate-100 dark:data-[state=checked]:bg-slate-100 dark:data-[state=checked]:text-black"
                        checked={selectedUsecases.includes(usecase.id)}
                      // onCheckedChange={(checked) => {
                      //   if (checked) {
                      //     setSelectedUsecases([
                      //       ...selectedUsecases,
                      //       usecase.id,
                      //     ]);
                      //   } else {
                      //     setSelectedUsecases(
                      //       selectedUsecases.filter((id) => id !== usecase.id)
                      //     );
                      //   }
                      // }}
                      />
                    </div> */}
                    <div className="flex justify-center items-center w-[40px] h-[40px] bg-[--action-btn-bg] rounded-full ">
                      {
                        usecase.id === "identity" ?
                          <IdCard className="w-5 h-5 text-[var(--theme-text)]" />
                          :
                          usecase.id === "infrastructure" ? <TbShieldCog className="w-5 h-5 text-[var(--theme-text)]" />
                            : usecase.id === "credential_exposure" ? <LuIdCard className="w-6 h-6 text-[var(--theme-text)]" />
                              : usecase.id === "spoofed_domains" ? <Globe className="w-5 h-5 text-[var(--theme-text)]" />
                                : null
                      }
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
              <div className="search-input-bg m-8"
                style={{ backgroundImage: `url("/backgrounds/search-input-bg-${resolvedTheme === "dark" ? "dark" : "light"}.png")` }}>
                <div className="flex justify-between items-center gap-3">
                  <div className="flex justify-center items-center w-[48px] h-[48px] bg-[--table-border] rounded-full">
                    <Globe className="w-5 h-5 text-[var(--theme-text)]" />
                  </div>
                  <h4>
                    <span className="text-[var(--theme-text)]">
                      Selected Use Cases:
                    </span>
                    {useCasesList.map((useCase, index) =>
                      selectedUsecases.includes(useCase.id) ? (
                        <span
                          key={index}
                          className="bg-[var(--action-btn-bg)] rounded-full px-2 py-1 text-[12px] text-[var(--theme-text)] mx-1"
                        >
                          {useCase.name}
                        </span>
                      ) : null
                    )}
                  </h4>
                </div>

                <div
                  className="search-mode-toggle"
                  role="tablist"
                  aria-label="How to run this scan"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={searchMode === "now"}
                    className={`search-mode-option ${searchMode === "now" ? "active" : ""}`}
                    onClick={() => setSearchMode("now")}
                  >
                    <Zap size={15} aria-hidden />
                    Run now
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={searchMode === "schedule"}
                    className={`search-mode-option ${searchMode === "schedule" ? "active" : ""}`}
                    onClick={() => setSearchMode("schedule")}
                  >
                    <CalendarClock size={15} aria-hidden />
                    Schedule
                  </button>
                </div>

                <div className="search-input-row flex justify-between items-center gap-3">
                  <Select
                    defaultValue="domain"
                    onValueChange={(value) => handleInputTypeChange(value)}
                  >
                    <SelectTrigger className="[&>span]:flex [&>span]:items-center [&>span]:gap-3 [&>span_svg]:shrink-0  w-[200px] outline-none border border-[var(--table-border)] h-full py-3 px-5 bg-[var(--table-header-bg)] rounded-full">
                      <SelectValue placeholder="Select Input" />
                    </SelectTrigger>
                    <SelectContent className="[&_*[role=option]>span>svg]:shrink-0  [&_*[role=option]>span]:end-2 [&_*[role=option]>span]:start-auto [&_*[role=option]>span]:flex [&_*[role=option]>span]:items-center [&_*[role=option]>span]:gap-3 [&_*[role=option]]:pe-8 [&_*[role=option]]:ps-2 bg-[var(--theme-card-bg)] text-[var(--theme-text)] border border-[var(--table-border)] rounded-lg">
                      <SelectItem value="domain" className="px-5 text-[var(--theme-text)]">
                        <FiGlobe size={13} aria-hidden="true" />
                        <span className="truncate">Domain</span>
                      </SelectItem>
                      <SelectItem value="email" disabled className="px-5 text-[var(--theme-text)]">
                        <FaRegEnvelope size={13} aria-hidden="true" />
                        <span className="truncate">Email</span>
                      </SelectItem>
                      <SelectItem value="username" disabled className="px-5 text-[var(--theme-text)]">
                        <FaUser size={13} aria-hidden="true" />
                        <span className="truncate">Username</span>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex-1 relative" ref={suggestionContainerRef}>
                    <input
                      type="text"
                      placeholder={`Enter ${inputType === "domain"
                        ? "Domain in format example.com"
                        : inputType === "username"
                          ? "Username in format example"
                          : "Email in format example@example.com"
                        }`}
                      className="search-input w-full"
                      value={searchQuery}
                      onChange={(e) => {
                        const nextValue = e.target.value;
                        setSearchQuery(nextValue);
                        if (inputType === "domain") {
                          setShowSuggestions(nextValue.trim().length > 0);
                        }
                      }}
                      onFocus={() => {
                        if (inputType === "domain" && domainSuggestions.length > 0) {
                          setShowSuggestions(true);
                        }
                      }}
                      disabled={isLoading || freeLimitExceeded}
                      onKeyDown={(e) => {
                        if (showSuggestions && domainSuggestions.length > 0) {
                          if (e.key === "ArrowDown") {
                            e.preventDefault();
                            setActiveSuggestionIndex((prev) => (prev + 1) % domainSuggestions.length);
                            return;
                          }
                          if (e.key === "ArrowUp") {
                            e.preventDefault();
                            setActiveSuggestionIndex((prev) => (prev <= 0 ? domainSuggestions.length - 1 : prev - 1));
                            return;
                          }
                          if (e.key === "Escape") {
                            e.preventDefault();
                            setShowSuggestions(false);
                            return;
                          }
                          if (e.key === "Enter" && activeSuggestionIndex >= 0) {
                            e.preventDefault();
                            handleSuggestionSelect(domainSuggestions[activeSuggestionIndex]);
                            return;
                          }
                        }
                        if (e.key === "Enter") {
                          e.preventDefault();
                          if (searchMode === "schedule") {
                            setScheduleModalOpen(true);
                          } else {
                            startSearch();
                          }
                        }
                      }}
                    />
                    {showSuggestions && domainSuggestions.length > 0 && (
                      <div className="search-suggestions scrollbar-thin">
                        {domainSuggestions.map((suggestion, index) => (
                          <button
                            type="button"
                            key={suggestion}
                            className={`suggestion-item ${index === activeSuggestionIndex ? "active" : ""}`}
                            onClick={() => handleSuggestionSelect(suggestion)}
                          >
                            <img
                              src={`https://www.google.com/s2/favicons?domain=${suggestion}&sz=64`}
                              alt=""
                              className="suggestion-favicon"
                              loading="lazy"
                            />
                            <div className="suggestion-content">
                              <span className="suggestion-domain mr-3">{suggestion}</span>
                              {suggestionLiveStatus[suggestion] === "checking" && <span className="suggestion-meta">Checking live status...</span>}
                              {suggestionLiveStatus[suggestion] === "live" && <span className="suggestion-meta text-[var(--theme-color)] font-medium flex items-center gap-1">
                                <span className="block w-2 h-2 bg-[#00FF00] rounded-full animate-pulse"></span> Live</span>}
                              {suggestionLiveStatus[suggestion] === "not_live" && <span className="suggestion-meta">Not reachable</span>}
                              {(suggestionLiveStatus[suggestion] === "unknown" ||
                                suggestionLiveStatus[suggestion] === undefined) &&
                                <span className="suggestion-meta">Status unavailable</span>}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="search-actions flex shrink-0">
                    <button
                      type="button"
                      className={`search-btn ${searchMode === "schedule" ? "search-btn-schedule-mode" : ""}`}
                      onClick={
                        searchMode === "schedule"
                          ? () => setScheduleModalOpen(true)
                          : startSearch
                      }
                      disabled={isLoading || freeLimitExceeded}
                      aria-label={
                        searchMode === "schedule"
                          ? "Open schedule options"
                          : "Run search now"
                      }
                    >
                      {searchMode === "schedule" ? (
                        <>
                          <CalendarClock size={17} aria-hidden />
                          Schedule search
                        </>
                      ) : (
                        "Search"
                      )}
                    </button>
                  </div>
                </div>

                <p className="search-mode-hint">
                  {searchMode === "now" ? (
                    <>
                      Starts your scan immediately. Need a future run?{" "}
                      <button
                        type="button"
                        className="search-mode-hint-link"
                        onClick={() => setSearchMode("schedule")}
                      >
                        Switch to Schedule
                      </button>
                    </>
                  ) : (
                    "Choose a date and optional recurrence — the scan runs automatically at that time."
                  )}
                </p>

                <ScheduleSearchModal
                  open={scheduleModalOpen}
                  onOpenChange={setScheduleModalOpen}
                  initialDomain={searchQuery}
                  inputType={inputType}
                  useCases={selectedUsecases}
                  onScheduled={getScanHistory}
                />

                {freeLimitExceeded && (
                  <div className=" text-sm flex gap-2 mt-2 pl-2 w-full text-left">
                    <CircleAlert size={16} className="mt-[2px]" />
                    You have reached the maximum number of searches.  <span className="text-[#7197ff] cursor-pointer" onClick={() => router.push("/pricing")}>Upgrade your plan</span> or buy credits to continue.
                  </div>
                )}
              </div>
            )}
            <SearchHistory
              historyLoading={historyLoading}
              instantScans={instantScans}
              scheduledScans={scheduledScans}
              deleteSearchHistory={deleteSearchHistory}
              cancelScheduledScan={cancelScheduledScan}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
