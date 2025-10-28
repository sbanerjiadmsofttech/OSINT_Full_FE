"use client";
import React, { useState } from "react";
import { FaBell } from "react-icons/fa";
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

const uniqueCategories = [
  {
    id: "cat1",
    name: "Identity & Account Risks",
    description:
      "Identify and mitigate risks related to leaked credentials and exposed user accounts.",
    active: true,
    icon: "/icon/identity_theft.svg",
  },
  {
    id: "cat2",
    name: "Brand & Executive Protection",
    description:
      "Safeguard brand reputation and monitor executive-related threats online.",
    active: true,
    icon: "/icon/shield_exclaimation.svg",
  },
  {
    id: "cat5",
    name: "Threat & Attack Surface Mapping",
    description:
      "Visualize and track external threats and exposed infrastructure assets.",
    active: true,
    icon: "/icon/map_folded.svg",
  },
  {
    id: "cat3",
    name: "Acquisitions & Corporate Risk",
    description:
      "Assess digital exposure and regulatory risks during corporate events like mergers.",
    active: false,
    icon: "/icon/puzzle_piece.svg",
  },
  {
    id: "cat4",
    name: "Third-Party & Vendor Risk",
    description:
      "Monitor and benchmark cyber risks introduced by third-party vendors.",
    active: false,
    icon: "/icon/risk_analysis.svg",
  },

  {
    id: "cat6",
    name: "Insider & Emerging Threats",
    description:
      "Detect emerging and insider threats across the open, deep, and dark web.",
    active: false,
    icon: "/icon/exclaimation_circle.svg",
  },
];

const useCasesList = [
  {
    name: "Credential Exposure & Identity Leakage",
    Investigates: "Leaked credentials in public dumps",
    Data: "Credentials, user mentions",
    "Scan Time": "Short",
    Risks: "Account takeover, identity theft",
    category: "Identity & Account Risks",
  },
  {
    name: "High-Value Role Risk Alerts",
    Investigates: "Sensitive personnel threats",
    Data: "Mentions, exposed info",
    "Scan Time": "Medium",
    Risks: "Targeted attacks, impersonation",
    category: "Identity & Account Risks",
  },
  {
    name: "Spoofed Domain & Brand Impersonation Risk",
    Investigates: "Look-alike domains, fake profiles, brand misuse",
    Data: "New domains, SSL certificates, app/store listings",
    "Scan Time": "Medium",
    Risks: "Phishing, fraud, brand damage",
    category: "Brand & Executive Protection",
  },
  {
    name: "Executive & VIP Brand Sentiment Monitoring",
    Investigates: "Negative sentiment and threats toward executives",
    Data: "Social posts, forums, dark-web mentions",
    "Scan Time": "Medium",
    Risks: "Harassment, doxxing, reputation harm",
    category: "Brand & Executive Protection",
  },
  {
    name: "Threat Actor Infrastructure Mapping",
    Investigates: "Assets and infrastructure controlled by threat actors",
    Data: "Open ports, service banners, DNS/certificates",
    "Scan Time": "Long",
    Risks: "C2 discovery, attack staging, lateral exposure",
    category: "Threat & Attack Surface Mapping",
  },
  {
    name: "Phishing Infrastructure Ecosystem Mapping",
    Investigates: "Phishing domains, kits, and hosting clusters",
    Data: "Passive DNS, subdomains, page templates",
    "Scan Time": "Medium",
    Risks: "Credential theft, malware delivery",
    category: "Threat & Attack Surface Mapping",
  },
  {
    name: "M&A Digital Exposure Assessment",
    Investigates: "External exposure of merger/acquisition targets",
    Data: "Hosts, services, leaked data",
    "Scan Time": "Medium",
    Risks: "Inherited risk, regulatory findings",
    category: "Acquisitions & Corporate Risk",
  },
  {
    name: "Regulatory Exposure Mapping",
    Investigates: "Exposed data that may violate regulations",
    Data: "PII, customer records, credentials",
    "Scan Time": "Short",
    Risks: "Fines, legal action, compliance gaps",
    category: "Acquisitions & Corporate Risk",
  },
  {
    name: "Third-Party Risk Monitoring",
    Investigates: "Vendor exposure that could affect your business",
    Data: "Vendor assets, leaks, weaknesses",
    "Scan Time": "Medium",
    Risks: "Supply-chain compromise, outages",
    category: "Third-Party & Vendor Risk",
  },
  {
    name: "Supply Chain Digital Exposure Benchmarking",
    Investigates: "Comparative exposure across vendors and partners",
    Data: "External footprint metrics, observed issues",
    "Scan Time": "Medium",
    Risks: "Concentrated supplier risk, dependency blind spots",
    category: "Third-Party & Vendor Risk",
  },
  {
    name: "Insider Threat Mapping",
    Investigates: "Leaked internal data indicating insider activity",
    Data: "Paste sites, dark-web dumps, internal artifacts",
    "Scan Time": "Short",
    Risks: "Data exfiltration, sabotage",
    category: "Insider & Emerging Threats",
  },
  {
    name: "Active Campaign Risk Alerts",
    Investigates: "Active threat campaigns in closed/underground channels",
    Data: "Dark-web chatter, Telegram posts",
    "Scan Time": "Short",
    Risks: "Rapidly evolving attacks, fraud",
    category: "Insider & Emerging Threats",
  },
];

const SearchPage = () => {
  const [category, setCategory] = useState<string>("");
  const [usecase, setUsecase] = useState<string>("");
  const { data: session } = useSession();
  const handleLogout = async () => {
    await signOut({ callbackUrl: "/login" });
  };
  return (
    <div className="search-page">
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
          <div className="search-card-bg p-[40px] border border-[#FFFFFF1A] rounded-[32px] banner-card">
            <h1 className="main-heading">
              Get Free Instant Tests On Your Security Posture
            </h1>
            <p className="main-description">
              Lorem ipsum dolor sit amet consectetur. Porttitor ssenectupuls
              volutpat egestas a enim commodo sed tellus ssenectus consectetur
            </p>
            <div className="grid grid-cols-3 gap-4 p-[40px] category-cards">
              <div className="col-span-3">
                <h2 className="text-[20px] font-semibold">Select Category</h2>
              </div>
              {uniqueCategories.map((category) => (
                <div
                  className="card"
                  key={category.id}
                  onClick={() => setCategory(category.name)}
                >
                  <div className="flex justify-between items-center gap-3">
                    <div className="flex justify-center items-center w-[40px] h-[40px] bg-[#FFFFFF1A] rounded-full">
                      <Image
                        src={category.icon}
                        alt="identity"
                        width={20}
                        height={20}
                        className="mb-1"
                      />
                    </div>
                    <h4>
                      <span>{category.name}</span>
                    </h4>
                  </div>
                  <p>{category.description}</p>
                </div>
              ))}
            </div>
            {category && category.length > 0 && (
              <div className="grid grid-cols-3 gap-4 p-[40px] pt-0 usecase-cards">
                <div className="col-span-3">
                  <h2 className="text-[20px] font-semibold">Select Usecase</h2>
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
            )}
            {usecase && usecase.length > 0 && (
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
                  <span>Domain</span>
                  <input
                    type="text"
                    placeholder="Enter Domain"
                    className="search-input"
                  />
                  <button className="search-btn">Search</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
