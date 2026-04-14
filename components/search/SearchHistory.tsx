"use client";
import React from "react";
import {
  Table,
  TableCaption,
  TableHeader,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@/components/ui/table";
import ClassicLoader from "@/components/loader";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { TbLoader } from "react-icons/tb";
import { MdOutlineDelete } from "react-icons/md";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import Image from "next/image";
import { cn } from "@/lib/utils"
import { FaArrowRight, FaEye, FaServer, FaUser, FaUserLock } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { BsPersonFillExclamation } from "react-icons/bs";
import { FiGlobe } from "react-icons/fi";

function getScoreColor(score: number) {
  if (score >= 80) return "text-red-400"
  if (score >= 60) return "text-amber-400"
  return "text-emerald-400"
}

function getScoreBg(score: number) {
  if (score >= 80) return "bg-red-500/10 border-red-500/20"
  if (score >= 60) return "bg-amber-500/10 border-amber-500/20"
  return "bg-emerald-500/10 border-emerald-500/20"
}

function getScoreBorderColor(score: number) {
  if (score >= 80) return "border-red-500"
  if (score >= 60) return "border-amber-500"
  return "border-emerald-500"
}

function getScoreRingColor(score: number) {
  if (score >= 80) return "stroke-red-400"
  if (score >= 60) return "stroke-amber-400"
  return "stroke-emerald-400"
}

// const data = [
//   {
//     "searchQuery": "gyde.ai",
//     "inputType": "domain",
//     "company_url": "https://img.logo.dev/gyde.ai?token=pk_TSdhf4CaQqavXK4uq6O4_A&size=64&format=webp&retina=true",
//     "sessionId": "56804a54ff09414489e9fffa4f71316c",
//     "usecases": [
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-04-08T08:30:01.300421",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 62.85,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 43.71,
//               "domainsEvaluated": 24,
//               "weight": 0.85,
//               "contribution": 37.15
//             },
//             "visualAnalysis": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0,
//               "threatClassifiedDomains": 0,
//               "domainsEvaluated": 24
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 20
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Similar to gyde.ai (edit distance 1)",
//                 "Has A record (active host)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 120
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 24 domain(s): 43.71. Most frequent risk indicators: Similar to gyde.ai (edit distance 1), Has A record (active host), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-04-08T08:25:04.666741",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 81.28999999999999,
//           "severity": "low",
//           "breakdown": {
//             "attackSurface": {
//               "score": 33.85,
//               "weight": 0.25,
//               "contribution": 8.46
//             },
//             "serviceExposure": {
//               "score": 26.44,
//               "weight": 0.2,
//               "contribution": 5.29
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 15.38,
//               "weight": 0.1,
//               "contribution": 1.54
//             },
//             "geographicSpread": {
//               "score": 11.93,
//               "weight": 0.1,
//               "contribution": 1.19
//             },
//             "subdomainRisk": {
//               "score": 8.15,
//               "weight": 0.15,
//               "contribution": 1.22
//             }
//           },
//           "interpretation": "Low infrastructure exposure observed with limited externally reachable assets. Overall infrastructure risk score: 18.71. Observed 9 public IP address(es). 20 exposed service endpoint(s) detected. Average risk score across enriched subdomains is 8.1."
//         }
//       },
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-04-08T08:21:28.300885",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 80.76,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 25,
//               "weight": 0.3,
//               "contribution": 7.5
//             },
//             "passwordExposureRate": {
//               "score": 25,
//               "weight": 0.25,
//               "contribution": 6.25
//             },
//             "recentBreachActivity": {
//               "score": 16.67,
//               "weight": 0.2,
//               "contribution": 3.33
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 21.58,
//               "weight": 0.1,
//               "contribution": 2.16
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-04-08T08:30:01.300421"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "eec9f5fd4c604c81bea14c9e00fd2440",
//     "usecases": [
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-03-31T13:44:03.503774",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 62.79,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 40.83,
//               "domainsEvaluated": 6,
//               "weight": 0.85,
//               "contribution": 34.71
//             },
//             "visualAnalysis": {
//               "score": 16.67,
//               "weight": 0.15,
//               "contribution": 2.5,
//               "threatClassifiedDomains": 1,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 33
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 40.83. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-03-31T13:44:03.503774"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "0bb8a28cb24244a8bb7e4eb7a78dd482",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-03-31T13:39:09.295188",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 87.91,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 0,
//               "weight": 0.3,
//               "contribution": 0
//             },
//             "passwordExposureRate": {
//               "score": 29.17,
//               "weight": 0.25,
//               "contribution": 7.29
//             },
//             "recentBreachActivity": {
//               "score": 8.33,
//               "weight": 0.2,
//               "contribution": 1.67
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-03-31T13:39:09.295188"
//   },
//   {
//     "searchQuery": "munichre.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "1863deb949d644b8b8a2d595538d3f4d",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-03-26T12:00:11.245100",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 92.12,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 1.23,
//               "weight": 0.3,
//               "contribution": 0.37
//             },
//             "passwordExposureRate": {
//               "score": 12.35,
//               "weight": 0.25,
//               "contribution": 3.09
//             },
//             "recentBreachActivity": {
//               "score": 4.56,
//               "weight": 0.2,
//               "contribution": 0.91
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 35.12,
//               "weight": 0.1,
//               "contribution": 3.51
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-03-26T12:05:55.867783",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 58.18,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 49.2,
//               "domainsEvaluated": 10,
//               "weight": 0.85,
//               "contribution": 41.82
//             },
//             "visualAnalysis": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0,
//               "threatClassifiedDomains": 0,
//               "domainsEvaluated": 10
//             },
//             "highestSeverityLevel": {
//               "level": "high",
//               "count": 3
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Highly similar to munichre.com (edit distance 1)",
//                 "Detected technique: homoglyph (+30)"
//               ],
//               "totalOccurrences": 44
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 10 domain(s): 49.2. Most frequent risk indicators: Has A record (active host), Highly similar to munichre.com (edit distance 1), Detected technique: homoglyph (+30)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-03-26T12:07:34.659570",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 75.59,
//           "severity": "low",
//           "breakdown": {
//             "attackSurface": {
//               "score": 42.91,
//               "weight": 0.25,
//               "contribution": 10.73
//             },
//             "serviceExposure": {
//               "score": 46.89,
//               "weight": 0.2,
//               "contribution": 9.38
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 10.5,
//               "weight": 0.1,
//               "contribution": 1.05
//             },
//             "geographicSpread": {
//               "score": 22.58,
//               "weight": 0.1,
//               "contribution": 2.26
//             },
//             "subdomainRisk": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             }
//           },
//           "interpretation": "Low infrastructure exposure observed with limited externally reachable assets. Overall infrastructure risk score: 24.41. Observed 54 public IP address(es). 87 exposed service endpoint(s) detected. Detected 1 expired SSL certificate(s) in the exposed infrastructure."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-03-26T12:07:34.659570"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "08b8566ca8e646baac06afb5fb85afd9",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-03-26T11:38:37.327982",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 87.99,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 0,
//               "weight": 0.3,
//               "contribution": 0
//             },
//             "passwordExposureRate": {
//               "score": 29.79,
//               "weight": 0.25,
//               "contribution": 7.45
//             },
//             "recentBreachActivity": {
//               "score": 7.11,
//               "weight": 0.2,
//               "contribution": 1.42
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-03-26T11:40:51.039706",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 62.79,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 40.83,
//               "domainsEvaluated": 6,
//               "weight": 0.85,
//               "contribution": 34.71
//             },
//             "visualAnalysis": {
//               "score": 16.67,
//               "weight": 0.15,
//               "contribution": 2.5,
//               "threatClassifiedDomains": 1,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 33
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 40.83. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-03-26T11:42:57.690633",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 73.62,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 30.89,
//               "weight": 0.25,
//               "contribution": 7.72
//             },
//             "serviceExposure": {
//               "score": 62.28,
//               "weight": 0.2,
//               "contribution": 12.46
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 11.64,
//               "weight": 0.15,
//               "contribution": 1.75
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 26.38. Observed 7 public IP address(es). 12 exposed service endpoint(s) detected. Detected 5 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 11.6."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-03-26T11:42:57.690633"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "dc41c50af417412ab62803265d26418f",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-03-17T11:17:26.860139",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 79.87,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 0,
//               "weight": 0.3,
//               "contribution": 0
//             },
//             "passwordExposureRate": {
//               "score": 60.87,
//               "weight": 0.25,
//               "contribution": 15.22
//             },
//             "recentBreachActivity": {
//               "score": 9.52,
//               "weight": 0.2,
//               "contribution": 1.9
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 30.1,
//               "weight": 0.1,
//               "contribution": 3.01
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-03-17T11:14:37.895826",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 62.79,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 40.83,
//               "domainsEvaluated": 6,
//               "weight": 0.85,
//               "contribution": 34.71
//             },
//             "visualAnalysis": {
//               "score": 16.67,
//               "weight": 0.15,
//               "contribution": 2.5,
//               "threatClassifiedDomains": 1,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 33
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 40.83. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-03-17T11:15:28.295702",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 74.86,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 30.89,
//               "weight": 0.25,
//               "contribution": 7.72
//             },
//             "serviceExposure": {
//               "score": 56.08,
//               "weight": 0.2,
//               "contribution": 11.22
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 11.64,
//               "weight": 0.15,
//               "contribution": 1.75
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 25.14. Observed 7 public IP address(es). 15 exposed service endpoint(s) detected. Detected 4 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 11.6."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-03-17T11:17:26.860139"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "aae9e0e1dfc44ee3ae63dfbbde1d6c8c",
//     "usecases": [
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-02-09T08:36:54.261296",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 60.67,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 43.33,
//               "domainsEvaluated": 6,
//               "weight": 0.85,
//               "contribution": 36.83
//             },
//             "visualAnalysis": {
//               "score": 16.67,
//               "weight": 0.15,
//               "contribution": 2.5,
//               "threatClassifiedDomains": 1,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 32
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 43.33. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-02-09T08:36:54.261296"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "bc0346248d6d41f6842c8dd1c2e25815",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-02-04T11:59:30.283395",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 81.08,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 3.7,
//               "weight": 0.3,
//               "contribution": 1.11
//             },
//             "passwordExposureRate": {
//               "score": 51.85,
//               "weight": 0.25,
//               "contribution": 12.96
//             },
//             "recentBreachActivity": {
//               "score": 8.67,
//               "weight": 0.2,
//               "contribution": 1.73
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 31.13,
//               "weight": 0.1,
//               "contribution": 3.11
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-02-04T12:02:00.545109",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-02-04T12:04:01.775241",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 73.26,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 30.89,
//               "weight": 0.25,
//               "contribution": 7.72
//             },
//             "serviceExposure": {
//               "score": 64.08,
//               "weight": 0.2,
//               "contribution": 12.82
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 11.64,
//               "weight": 0.15,
//               "contribution": 1.75
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 26.74. Observed 7 public IP address(es). 15 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 11.6."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-02-04T12:04:01.775241"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "f12b2ea0bdca4c489fb07b246ca229b8",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-02-04T11:00:28.017111",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 81.08,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 3.7,
//               "weight": 0.3,
//               "contribution": 1.11
//             },
//             "passwordExposureRate": {
//               "score": 51.85,
//               "weight": 0.25,
//               "contribution": 12.96
//             },
//             "recentBreachActivity": {
//               "score": 8.67,
//               "weight": 0.2,
//               "contribution": 1.73
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 31.13,
//               "weight": 0.1,
//               "contribution": 3.11
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-02-04T11:00:28.017111"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "0362fb5f30b44c6bb4742990dd07e18b",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-02-04T08:42:18.747479",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 81.08,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 3.7,
//               "weight": 0.3,
//               "contribution": 1.11
//             },
//             "passwordExposureRate": {
//               "score": 51.85,
//               "weight": 0.25,
//               "contribution": 12.96
//             },
//             "recentBreachActivity": {
//               "score": 8.67,
//               "weight": 0.2,
//               "contribution": 1.73
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 31.13,
//               "weight": 0.1,
//               "contribution": 3.11
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-02-04T08:43:43.258373",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-02-04T08:46:53.288435",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 73.26,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 30.89,
//               "weight": 0.25,
//               "contribution": 7.72
//             },
//             "serviceExposure": {
//               "score": 64.08,
//               "weight": 0.2,
//               "contribution": 12.82
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 11.64,
//               "weight": 0.15,
//               "contribution": 1.75
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 26.74. Observed 7 public IP address(es). 15 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 11.6."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-02-04T08:46:53.288435"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "72f5194a10044491857d012587013618",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-02-03T14:53:33.072675",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 81.08,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 3.7,
//               "weight": 0.3,
//               "contribution": 1.11
//             },
//             "passwordExposureRate": {
//               "score": 51.85,
//               "weight": 0.25,
//               "contribution": 12.96
//             },
//             "recentBreachActivity": {
//               "score": 8.67,
//               "weight": 0.2,
//               "contribution": 1.73
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 31.13,
//               "weight": 0.1,
//               "contribution": 3.11
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-02-03T14:53:33.072675"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "e0b2ab59ac774ffa9665f7d063fc54c9",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-02-02T08:31:11.889136",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 88.18,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 1.89,
//               "weight": 0.3,
//               "contribution": 0.57
//             },
//             "passwordExposureRate": {
//               "score": 26.42,
//               "weight": 0.25,
//               "contribution": 6.6
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-02-02T08:32:53.662855",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-02-02T08:35:48.357006",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 73.26,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 30.89,
//               "weight": 0.25,
//               "contribution": 7.72
//             },
//             "serviceExposure": {
//               "score": 64.08,
//               "weight": 0.2,
//               "contribution": 12.82
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 11.64,
//               "weight": 0.15,
//               "contribution": 1.75
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 26.74. Observed 7 public IP address(es). 15 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 11.6."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-02-02T08:35:48.357006"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "ad49e87aaa0d45ef8ff664949dc79293",
//     "usecases": [
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-30T11:27:54.093466",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-30T11:27:54.093466"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "9f1834caf17d42b0af42c38c42872e72",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-29T06:44:53.307419",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 93.4,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 0,
//               "weight": 0.3,
//               "contribution": 0
//             },
//             "passwordExposureRate": {
//               "score": 26.42,
//               "weight": 0.25,
//               "contribution": 6.6
//             },
//             "recentBreachActivity": {
//               "score": 0,
//               "weight": 0.2,
//               "contribution": 0
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 0,
//               "weight": 0.1,
//               "contribution": 0
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-29T06:46:11.235032",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-29T06:49:12.855113",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 73.26,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 30.89,
//               "weight": 0.25,
//               "contribution": 7.72
//             },
//             "serviceExposure": {
//               "score": 64.08,
//               "weight": 0.2,
//               "contribution": 12.82
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 11.64,
//               "weight": 0.15,
//               "contribution": 1.75
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 26.74. Observed 7 public IP address(es). 15 exposed service endpoint(s) detected. Detected 5 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 11.6."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-29T06:49:12.855113"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "b88d781ba3ea46bda02977f54698c8a6",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-28T11:29:17.628297",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 88.18,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 1.89,
//               "weight": 0.3,
//               "contribution": 0.57
//             },
//             "passwordExposureRate": {
//               "score": 26.42,
//               "weight": 0.25,
//               "contribution": 6.6
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-28T11:29:17.628297"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "bfb48baf054141e0835ca2781e944cd2",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-28T07:35:57.465892",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-28T07:37:35.914632",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-28T07:40:22.533473",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 73.26,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 30.89,
//               "weight": 0.25,
//               "contribution": 7.72
//             },
//             "serviceExposure": {
//               "score": 64.08,
//               "weight": 0.2,
//               "contribution": 12.82
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 11.64,
//               "weight": 0.15,
//               "contribution": 1.75
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 26.74. Observed 7 public IP address(es). 15 exposed service endpoint(s) detected. Detected 5 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 11.6."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-28T07:40:22.533473"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "e452a86c7079478684e99c42b5f11dc4",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-27T14:53:40.948822",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-27T14:53:40.948822"
//   },
//   {
//     "searchQuery": "witte-automotive.de",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "e21f43591de441ddaad12b74aa105c3d",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-27T14:29:25.783205",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 99.12,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 0,
//               "weight": 0.3,
//               "contribution": 0
//             },
//             "passwordExposureRate": {
//               "score": 2.5,
//               "weight": 0.25,
//               "contribution": 0.62
//             },
//             "recentBreachActivity": {
//               "score": 0,
//               "weight": 0.2,
//               "contribution": 0
//             },
//             "passwordSecurityQuality": {
//               "score": 1.72,
//               "weight": 0.15,
//               "contribution": 0.26
//             },
//             "breachSourceDiversity": {
//               "score": 0,
//               "weight": 0.1,
//               "contribution": 0
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-27T14:30:46.333788",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 87.69,
//           "severity": "low",
//           "breakdown": {
//             "attackSurface": {
//               "score": 19.43,
//               "weight": 0.25,
//               "contribution": 4.86
//             },
//             "serviceExposure": {
//               "score": 18.06,
//               "weight": 0.2,
//               "contribution": 3.61
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 6.62,
//               "weight": 0.1,
//               "contribution": 0.66
//             },
//             "geographicSpread": {
//               "score": 7.53,
//               "weight": 0.1,
//               "contribution": 0.75
//             },
//             "subdomainRisk": {
//               "score": 9.5,
//               "weight": 0.15,
//               "contribution": 1.43
//             }
//           },
//           "interpretation": "Low infrastructure exposure observed with limited externally reachable assets. Overall infrastructure risk score: 12.31. Observed 2 public IP address(es). 7 exposed service endpoint(s) detected. Average risk score across enriched subdomains is 9.5."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-27T14:29:38.776604",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 50,
//           "severity": "high",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 50,
//               "domainsEvaluated": 1
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 1
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Similar to witte-automotive.de (edit distance 3)",
//                 "Brand string placed in subdomain",
//                 "TLD swap: .de → .com"
//               ],
//               "totalOccurrences": 4
//             }
//           },
//           "interpretation": "High spoofing risk with multiple indicators that require immediate mitigation. Average risk score across 1 domain(s): 50.0. Most frequent risk indicators: Similar to witte-automotive.de (edit distance 3), Brand string placed in subdomain, TLD swap: .de → .com."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-27T14:30:46.333788"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "0c211bed78c542bbbb1d496791d20891",
//     "usecases": [
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-23T10:45:10.539626",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-23T10:45:10.539626"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "7ee935cccc9a4d7abf59ea117bc7c18c",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-21T08:37:50.671938",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-21T08:39:42.063324",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-21T08:43:20.554457",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 73.26,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 30.89,
//               "weight": 0.25,
//               "contribution": 7.72
//             },
//             "serviceExposure": {
//               "score": 64.08,
//               "weight": 0.2,
//               "contribution": 12.82
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 11.64,
//               "weight": 0.15,
//               "contribution": 1.75
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 26.74. Observed 7 public IP address(es). 15 exposed service endpoint(s) detected. Detected 5 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 11.6."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-21T08:43:20.554457"
//   },
//   {
//     "searchQuery": "witte-automotive.de",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "ece1075b61fd467e82f62e598860c2d0",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-20T13:13:49.796846",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 99.12,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 0,
//               "weight": 0.3,
//               "contribution": 0
//             },
//             "passwordExposureRate": {
//               "score": 2.5,
//               "weight": 0.25,
//               "contribution": 0.62
//             },
//             "recentBreachActivity": {
//               "score": 0,
//               "weight": 0.2,
//               "contribution": 0
//             },
//             "passwordSecurityQuality": {
//               "score": 1.72,
//               "weight": 0.15,
//               "contribution": 0.26
//             },
//             "breachSourceDiversity": {
//               "score": 0,
//               "weight": 0.1,
//               "contribution": 0
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-20T13:13:49.796846"
//   },
//   {
//     "searchQuery": "witte-automotive.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "7cee2bf598c546b6beb4a0edb3ead156",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-20T13:13:16.804015",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 100,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 0,
//               "weight": 0.3,
//               "contribution": 0
//             },
//             "passwordExposureRate": {
//               "score": 0,
//               "weight": 0.25,
//               "contribution": 0
//             },
//             "recentBreachActivity": {
//               "score": 0,
//               "weight": 0.2,
//               "contribution": 0
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 0,
//               "weight": 0.1,
//               "contribution": 0
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-20T13:13:16.804015"
//   },
//   {
//     "searchQuery": "witte-automotive.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "9dc22cc020eb4c618c4c6f9f36bd256a",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-20T13:10:02.896841",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 100,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 0,
//               "weight": 0.3,
//               "contribution": 0
//             },
//             "passwordExposureRate": {
//               "score": 0,
//               "weight": 0.25,
//               "contribution": 0
//             },
//             "recentBreachActivity": {
//               "score": 0,
//               "weight": 0.2,
//               "contribution": 0
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 0,
//               "weight": 0.1,
//               "contribution": 0
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-20T13:10:02.896841"
//   },
//   {
//     "searchQuery": "witte-automotive.de",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "9765f686688143679f20a34830436c9f",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-20T13:07:39.098106",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 99.12,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 0,
//               "weight": 0.3,
//               "contribution": 0
//             },
//             "passwordExposureRate": {
//               "score": 2.5,
//               "weight": 0.25,
//               "contribution": 0.62
//             },
//             "recentBreachActivity": {
//               "score": 0,
//               "weight": 0.2,
//               "contribution": 0
//             },
//             "passwordSecurityQuality": {
//               "score": 1.72,
//               "weight": 0.15,
//               "contribution": 0.26
//             },
//             "breachSourceDiversity": {
//               "score": 0,
//               "weight": 0.1,
//               "contribution": 0
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-20T13:07:39.098106"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "ef9fa43b18d048e98401c5a52a62b151",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-20T08:04:37.820306",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-20T08:04:37.820306"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "c05c52522a624784b28041abf5af1d7f",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-08T13:54:30.500599",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-08T13:55:50.872048",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-08T13:59:03.663852",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 73.26,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 30.89,
//               "weight": 0.25,
//               "contribution": 7.72
//             },
//             "serviceExposure": {
//               "score": 64.08,
//               "weight": 0.2,
//               "contribution": 12.82
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 11.64,
//               "weight": 0.15,
//               "contribution": 1.75
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 26.74. Observed 7 public IP address(es). 15 exposed service endpoint(s) detected. Detected 5 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 11.6."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-08T13:59:03.663852"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "9d4bbd4fb7214e5ba5c904d973c1680a",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-08T13:35:11.622011",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-08T13:35:11.622011"
//   },
//   {
//     "searchQuery": "munichre.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "89a29b721d9544f19dd998d82c17fee3",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-07T15:58:57.531828",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 79.74,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 11.49,
//               "weight": 0.3,
//               "contribution": 3.45
//             },
//             "passwordExposureRate": {
//               "score": 11.49,
//               "weight": 0.25,
//               "contribution": 2.87
//             },
//             "recentBreachActivity": {
//               "score": 4.74,
//               "weight": 0.2,
//               "contribution": 0.95
//             },
//             "passwordSecurityQuality": {
//               "score": 63.64,
//               "weight": 0.15,
//               "contribution": 9.55
//             },
//             "breachSourceDiversity": {
//               "score": 34.49,
//               "weight": 0.1,
//               "contribution": 3.45
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-07T15:58:57.531828"
//   },
//   {
//     "searchQuery": "munichre.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "a31d46b02c4842c389aeb40c0139bae4",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-07T15:46:49.007105",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 79.74,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 11.49,
//               "weight": 0.3,
//               "contribution": 3.45
//             },
//             "passwordExposureRate": {
//               "score": 11.49,
//               "weight": 0.25,
//               "contribution": 2.87
//             },
//             "recentBreachActivity": {
//               "score": 4.74,
//               "weight": 0.2,
//               "contribution": 0.95
//             },
//             "passwordSecurityQuality": {
//               "score": 63.64,
//               "weight": 0.15,
//               "contribution": 9.55
//             },
//             "breachSourceDiversity": {
//               "score": 34.49,
//               "weight": 0.1,
//               "contribution": 3.45
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-07T15:46:49.007105"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "acf0eb241dd842bc9d76385d54d3c6f2",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-07T15:40:16.477962",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-07T15:40:16.477962"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "c5fbf304cfa34621bf2274269b49b62c",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-06T13:19:44.812308",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-06T13:24:51.517668",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-06T13:23:50.041592",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 73.26,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 30.89,
//               "weight": 0.25,
//               "contribution": 7.72
//             },
//             "serviceExposure": {
//               "score": 64.08,
//               "weight": 0.2,
//               "contribution": 12.82
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 11.64,
//               "weight": 0.15,
//               "contribution": 1.75
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 26.74. Observed 7 public IP address(es). 15 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 11.6."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-06T13:24:51.517668"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "e76f12e440b84c01b331996be4deae49",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2026-01-06T11:53:01.526487",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2026-01-06T11:53:01.526487"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "be4e5880ad444420bf51ae926d59f054",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-24T10:58:40.790436",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-24T11:01:33.059184",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-24T11:01:27.141770",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 74.11,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 28.23,
//               "weight": 0.25,
//               "contribution": 7.06
//             },
//             "serviceExposure": {
//               "score": 64.61,
//               "weight": 0.2,
//               "contribution": 12.92
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 9.67,
//               "weight": 0.15,
//               "contribution": 1.45
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 25.89. Observed 7 public IP address(es). 16 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 9.7."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-24T11:01:33.059184"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "e405e14c7c3a4d7299970e43d2cd943f",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-23T08:46:06.754305",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-23T08:46:06.754305"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "943e0429f48345a4a2176c99b83d8d63",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-23T08:45:54.730627",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-23T08:45:54.730627"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "c034ffd916ca43238db138e45c0bcdcc",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-22T12:34:19.802011",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-22T12:34:19.802011"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "8478f5d9288545c0b6dbf3c4725cce7a",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-22T08:55:41.376210",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-22T08:59:04.141536",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-22T08:58:35.052610",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 74.11,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 28.23,
//               "weight": 0.25,
//               "contribution": 7.06
//             },
//             "serviceExposure": {
//               "score": 64.61,
//               "weight": 0.2,
//               "contribution": 12.92
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 9.67,
//               "weight": 0.15,
//               "contribution": 1.45
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 25.89. Observed 7 public IP address(es). 16 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 9.7."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-22T08:59:04.141536"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "b9474f2a64dd46bf828fb10d006fd609",
//     "usecases": [
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-19T08:44:22.137074",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-19T08:43:50.157021",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 74.11,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 28.23,
//               "weight": 0.25,
//               "contribution": 7.06
//             },
//             "serviceExposure": {
//               "score": 64.61,
//               "weight": 0.2,
//               "contribution": 12.92
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 9.67,
//               "weight": 0.15,
//               "contribution": 1.45
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 25.89. Observed 7 public IP address(es). 16 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 9.7."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-19T08:44:22.137074"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "f656f9e31c5f4e46bad527a57fe2010f",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-19T08:40:29.772470",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-19T08:40:29.772470"
//   },
//   {
//     "searchQuery": "jan.zarzycki@sclowy.com",
//     "inputType": "email",
//     "company_url": null,
//     "sessionId": "eaef3d79a9b44cc6893e2fadb78368bb",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-18T10:44:22.533697",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "score": 85,
//           "level": "Critical",
//           "context": {
//             "totalExposures": 8,
//             "totalPasswordExposures": 1,
//             "totalHibpBreaches": 0
//           }
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-18T10:44:22.533697"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "2e92464b61d14156aa73bea3fc8fde2d",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-18T08:43:39.980851",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-18T08:43:39.980851"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "04b9af1a35394c7d8a69b3ce6b680d97",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-17T13:02:43.574563",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-17T13:02:43.574563"
//   },
//   {
//     "searchQuery": "test@gmail.com",
//     "inputType": "email",
//     "company_url": null,
//     "sessionId": "afd9caf629d24949871343cbdeb21d63",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-17T12:47:28.346965",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-17T12:47:28.346965"
//   },
//   {
//     "searchQuery": "spectraforce.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "c836826a18194183ae742ad6f771c4e4",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-16T10:41:13.880945",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 90.85,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 0,
//               "weight": 0.3,
//               "contribution": 0
//             },
//             "passwordExposureRate": {
//               "score": 19.78,
//               "weight": 0.25,
//               "contribution": 4.95
//             },
//             "recentBreachActivity": {
//               "score": 0,
//               "weight": 0.2,
//               "contribution": 0
//             },
//             "passwordSecurityQuality": {
//               "score": 28,
//               "weight": 0.15,
//               "contribution": 4.2
//             },
//             "breachSourceDiversity": {
//               "score": 0,
//               "weight": 0.1,
//               "contribution": 0
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-16T10:41:13.880945"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "a4f798d147ee45288defc96f2efdb337",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-11T10:17:13.426494",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-11T10:17:13.426494"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "d40cc3cf498b4df1908b42bf50871e8f",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-10T13:37:09.577076",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-10T13:37:09.577076"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "03c2980adf794ef19f7fb62c25320da9",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-09T15:05:19.789004",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-09T15:08:08.630719",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-09T15:08:05.888288",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 74.11,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 28.23,
//               "weight": 0.25,
//               "contribution": 7.06
//             },
//             "serviceExposure": {
//               "score": 64.61,
//               "weight": 0.2,
//               "contribution": 12.92
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 9.67,
//               "weight": 0.15,
//               "contribution": 1.45
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 25.89. Observed 7 public IP address(es). 16 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 9.7."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-09T15:08:08.630719"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "c6017a456d714d58aea60b60cba652fa",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-09T14:38:33.779756",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-09T14:38:33.779756"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "7097e2e2c4fe4f5c96127e18be583e68",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-09T13:49:52.425815",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-09T13:49:52.425815"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "fb254ba03247427897e9f0dedda5257d",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-09T08:26:29.557163",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-09T08:26:29.557163"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "cb5a6cfed0b640d6ae810fd3e6b6ab5d",
//     "usecases": [
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-09T08:12:20.609700",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 52.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-09T08:12:20.609700"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "92a961c9a1ce40c9a515dd0a6512ead7",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-08T12:58:39.067671",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-08T12:58:39.067671"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "4d44ddc38eb24e118c166062481200d7",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-05T09:37:46.531724",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.38,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 28.3,
//               "weight": 0.3,
//               "contribution": 8.49
//             },
//             "passwordExposureRate": {
//               "score": 28.3,
//               "weight": 0.25,
//               "contribution": 7.08
//             },
//             "recentBreachActivity": {
//               "score": 7.59,
//               "weight": 0.2,
//               "contribution": 1.52
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.36,
//               "weight": 0.1,
//               "contribution": 3.14
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-05T09:39:34.700469",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 74.11,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 28.23,
//               "weight": 0.25,
//               "contribution": 7.06
//             },
//             "serviceExposure": {
//               "score": 64.61,
//               "weight": 0.2,
//               "contribution": 12.92
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 9.67,
//               "weight": 0.15,
//               "contribution": 1.45
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 25.89. Observed 7 public IP address(es). 16 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 9.7."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-05T09:39:34.700469"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "4e77445b52f74540b3f3a212dd8957e2",
//     "usecases": [
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-03T14:13:34.508681",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 74.11,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 28.23,
//               "weight": 0.25,
//               "contribution": 7.06
//             },
//             "serviceExposure": {
//               "score": 64.61,
//               "weight": 0.2,
//               "contribution": 12.92
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 9.67,
//               "weight": 0.15,
//               "contribution": 1.45
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 25.89. Observed 7 public IP address(es). 16 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 9.7."
//         }
//       },
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-03T14:11:30.171094",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 70.28999999999999,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 35.29,
//               "weight": 0.3,
//               "contribution": 10.59
//             },
//             "passwordExposureRate": {
//               "score": 44.12,
//               "weight": 0.25,
//               "contribution": 11.03
//             },
//             "recentBreachActivity": {
//               "score": 7.93,
//               "weight": 0.2,
//               "contribution": 1.59
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.13,
//               "weight": 0.1,
//               "contribution": 3.11
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-03T14:13:34.508681"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "4718cd91756e4d7c8ef9ac95613f0bf6",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-03T12:11:41.051892",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 29.71,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 35.29,
//               "weight": 0.3,
//               "contribution": 10.59
//             },
//             "passwordExposureRate": {
//               "score": 44.12,
//               "weight": 0.25,
//               "contribution": 11.03
//             },
//             "recentBreachActivity": {
//               "score": 7.93,
//               "weight": 0.2,
//               "contribution": 1.59
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.13,
//               "weight": 0.1,
//               "contribution": 3.11
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-03T12:14:05.094313",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 47.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-03T12:13:55.863471",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 25.89,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 28.23,
//               "weight": 0.25,
//               "contribution": 7.06
//             },
//             "serviceExposure": {
//               "score": 64.61,
//               "weight": 0.2,
//               "contribution": 12.92
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 9.67,
//               "weight": 0.15,
//               "contribution": 1.45
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 25.89. Observed 7 public IP address(es). 16 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 9.7."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-03T12:14:05.094313"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "5bdab6f08ed84d5bb29d9658c3ffd76d",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-03T12:07:46.042498",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 29.71,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 35.29,
//               "weight": 0.3,
//               "contribution": 10.59
//             },
//             "passwordExposureRate": {
//               "score": 44.12,
//               "weight": 0.25,
//               "contribution": 11.03
//             },
//             "recentBreachActivity": {
//               "score": 7.93,
//               "weight": 0.2,
//               "contribution": 1.59
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.13,
//               "weight": 0.1,
//               "contribution": 3.11
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-03T12:10:37.217454",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 47.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-03T12:10:21.481783",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 25.89,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 28.23,
//               "weight": 0.25,
//               "contribution": 7.06
//             },
//             "serviceExposure": {
//               "score": 64.61,
//               "weight": 0.2,
//               "contribution": 12.92
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 9.67,
//               "weight": 0.15,
//               "contribution": 1.45
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 25.89. Observed 7 public IP address(es). 16 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 9.7."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-03T12:10:37.217454"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "63c0bf9a6aab43f2b9ff3fe8eecd389c",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-03T12:02:37.117559",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 29.71,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 35.29,
//               "weight": 0.3,
//               "contribution": 10.59
//             },
//             "passwordExposureRate": {
//               "score": 44.12,
//               "weight": 0.25,
//               "contribution": 11.03
//             },
//             "recentBreachActivity": {
//               "score": 7.93,
//               "weight": 0.2,
//               "contribution": 1.59
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.13,
//               "weight": 0.1,
//               "contribution": 3.11
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-03T12:05:22.939641",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 47.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-03T12:05:20.195573",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 25.89,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 28.23,
//               "weight": 0.25,
//               "contribution": 7.06
//             },
//             "serviceExposure": {
//               "score": 64.61,
//               "weight": 0.2,
//               "contribution": 12.92
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 9.67,
//               "weight": 0.15,
//               "contribution": 1.45
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 25.89. Observed 7 public IP address(es). 16 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 9.7."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-03T12:05:22.939641"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "a8d71536511e4e8c85069d0bfedc12d1",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-03T11:50:30.273724",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 29.71,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 35.29,
//               "weight": 0.3,
//               "contribution": 10.59
//             },
//             "passwordExposureRate": {
//               "score": 44.12,
//               "weight": 0.25,
//               "contribution": 11.03
//             },
//             "recentBreachActivity": {
//               "score": 7.93,
//               "weight": 0.2,
//               "contribution": 1.59
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.13,
//               "weight": 0.1,
//               "contribution": 3.11
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-03T11:53:10.758383",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 47.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-12-03T11:52:51.102708",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 25.89,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 28.23,
//               "weight": 0.25,
//               "contribution": 7.06
//             },
//             "serviceExposure": {
//               "score": 64.61,
//               "weight": 0.2,
//               "contribution": 12.92
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 9.67,
//               "weight": 0.15,
//               "contribution": 1.45
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 25.89. Observed 7 public IP address(es). 16 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 9.7."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-12-03T11:53:10.758383"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "08640ce553ba4480bc62b51464317601",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-28T12:53:17.905087",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 35.32,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 44.44,
//               "weight": 0.3,
//               "contribution": 13.33
//             },
//             "passwordExposureRate": {
//               "score": 55.56,
//               "weight": 0.25,
//               "contribution": 13.89
//             },
//             "recentBreachActivity": {
//               "score": 7.93,
//               "weight": 0.2,
//               "contribution": 1.59
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.13,
//               "weight": 0.1,
//               "contribution": 3.11
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-28T12:56:07.317873",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 47.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-28T12:55:36.663081",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 25.78,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 28.23,
//               "weight": 0.25,
//               "contribution": 7.06
//             },
//             "serviceExposure": {
//               "score": 64.08,
//               "weight": 0.2,
//               "contribution": 12.82
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 9.67,
//               "weight": 0.15,
//               "contribution": 1.45
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 25.78. Observed 7 public IP address(es). 15 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 9.7."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-28T12:56:07.317873"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "9eb4e7d5cb3c4138b5e1f7a5a4b8e991",
//     "usecases": [
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-28T11:57:12.877055",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {
//           "overallScore": 25.78,
//           "severity": "medium",
//           "breakdown": {
//             "attackSurface": {
//               "score": 28.23,
//               "weight": 0.25,
//               "contribution": 7.06
//             },
//             "serviceExposure": {
//               "score": 64.08,
//               "weight": 0.2,
//               "contribution": 12.82
//             },
//             "websiteReputation": {
//               "score": 5,
//               "weight": 0.2,
//               "contribution": 1
//             },
//             "infrastructureDiversity": {
//               "score": 17.12,
//               "weight": 0.1,
//               "contribution": 1.71
//             },
//             "geographicSpread": {
//               "score": 17.47,
//               "weight": 0.1,
//               "contribution": 1.75
//             },
//             "subdomainRisk": {
//               "score": 9.67,
//               "weight": 0.15,
//               "contribution": 1.45
//             }
//           },
//           "interpretation": "Moderate infrastructure exposure with expanding attack surface and services. Overall infrastructure risk score: 25.78. Observed 7 public IP address(es). 15 exposed service endpoint(s) detected. Detected 6 expired SSL certificate(s) in the exposed infrastructure. Average risk score across enriched subdomains is 9.7."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-28T11:57:12.877055"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "8e44b06d98264381afd80f9c66ce96bc",
//     "usecases": [
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-28T08:52:04.973377",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-28T08:52:04.973377"
//   },
//   {
//     "searchQuery": "munichre.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "f444706e09c04823b08af70274e86f6f",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-27T14:41:27.235889",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 22.15,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 14.93,
//               "weight": 0.3,
//               "contribution": 4.48
//             },
//             "passwordExposureRate": {
//               "score": 14.93,
//               "weight": 0.25,
//               "contribution": 3.73
//             },
//             "recentBreachActivity": {
//               "score": 4.74,
//               "weight": 0.2,
//               "contribution": 0.95
//             },
//             "passwordSecurityQuality": {
//               "score": 63.64,
//               "weight": 0.15,
//               "contribution": 9.55
//             },
//             "breachSourceDiversity": {
//               "score": 34.49,
//               "weight": 0.1,
//               "contribution": 3.45
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-27T16:45:55.296443",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {}
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-27T14:43:39.645339",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 50.62,
//           "severity": "high",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 50.62,
//               "domainsEvaluated": 8
//             },
//             "highestSeverityLevel": {
//               "level": "high",
//               "count": 1
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Highly similar to munichre.com (edit distance 1)",
//                 "Detected technique: homoglyph (+30)"
//               ],
//               "totalOccurrences": 23
//             }
//           },
//           "interpretation": "High spoofing risk with multiple indicators that require immediate mitigation. Average risk score across 8 domain(s): 50.62. Most frequent risk indicators: Has A record (active host), Highly similar to munichre.com (edit distance 1), Detected technique: homoglyph (+30)."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-27T16:45:55.296443"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "e91eb086bbc14dae943da644cb80661a",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-27T14:56:29.157155",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 35.32,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 44.44,
//               "weight": 0.3,
//               "contribution": 13.33
//             },
//             "passwordExposureRate": {
//               "score": 55.56,
//               "weight": 0.25,
//               "contribution": 13.89
//             },
//             "recentBreachActivity": {
//               "score": 7.93,
//               "weight": 0.2,
//               "contribution": 1.59
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.13,
//               "weight": 0.1,
//               "contribution": 3.11
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-27T14:59:06.963210",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 47.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-27T14:58:35.168341",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-27T14:59:06.963210"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "68876b0275fd4d4fb9dcb10db8b95f61",
//     "usecases": [
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-27T10:47:24.243137",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {}
//       },
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-27T10:45:18.690608",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 35.32,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 44.44,
//               "weight": 0.3,
//               "contribution": 13.33
//             },
//             "passwordExposureRate": {
//               "score": 55.56,
//               "weight": 0.25,
//               "contribution": 13.89
//             },
//             "recentBreachActivity": {
//               "score": 7.93,
//               "weight": 0.2,
//               "contribution": 1.59
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.13,
//               "weight": 0.1,
//               "contribution": 3.11
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-27T10:47:24.243137"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "fe0e33275c9847a687fd8764a3e4d3bf",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-25T11:44:11.792440",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 35.32,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 44.44,
//               "weight": 0.3,
//               "contribution": 13.33
//             },
//             "passwordExposureRate": {
//               "score": 55.56,
//               "weight": 0.25,
//               "contribution": 13.89
//             },
//             "recentBreachActivity": {
//               "score": 7.93,
//               "weight": 0.2,
//               "contribution": 1.59
//             },
//             "passwordSecurityQuality": {
//               "score": 22.64,
//               "weight": 0.15,
//               "contribution": 3.4
//             },
//             "breachSourceDiversity": {
//               "score": 31.13,
//               "weight": 0.1,
//               "contribution": 3.11
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-25T11:46:42.180344",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-25T11:46:42.180344"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "1c01dc7505b2423da08f9b33865b6aef",
//     "usecases": [
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T12:26:59.238837",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 47.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       },
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T12:24:03.468823",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 40.75,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 62.5,
//               "weight": 0.25,
//               "contribution": 15.62
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 60,
//               "weight": 0.15,
//               "contribution": 9
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-21T12:26:59.238837"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "1061f99dbf024e41a04f183f523375cf",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T12:24:33.910381",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 40.75,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 62.5,
//               "weight": 0.25,
//               "contribution": 15.62
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 60,
//               "weight": 0.15,
//               "contribution": 9
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-21T12:24:33.910381"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "840773a063aa44bda9bd7a0bf9e8b54f",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T11:55:38.690258",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T11:58:29.275816",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 47.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-21T11:58:29.275816"
//   },
//   {
//     "searchQuery": "infoseck2k.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "7882cbc83a544fc680d3b788cc69a29c",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T11:46:32.891526",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 76.87,
//           "severity": "critical",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 100,
//               "weight": 0.3,
//               "contribution": 30
//             },
//             "passwordExposureRate": {
//               "score": 100,
//               "weight": 0.25,
//               "contribution": 25
//             },
//             "recentBreachActivity": {
//               "score": 100,
//               "weight": 0.2,
//               "contribution": 20
//             },
//             "passwordSecurityQuality": {
//               "score": 4.44,
//               "weight": 0.15,
//               "contribution": 0.67
//             },
//             "breachSourceDiversity": {
//               "score": 12.04,
//               "weight": 0.1,
//               "contribution": 1.2
//             }
//           },
//           "interpretation": "Critical risk level. Severe credential exposures detected with recent breach activity. Emergency response required to contain potential security incidents."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T11:50:37.403953",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 0,
//           "severity": "low",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 0,
//               "domainsEvaluated": 0
//             },
//             "highestSeverityLevel": {
//               "level": "low",
//               "count": 0
//             },
//             "commonRiskFactors": {
//               "factors": [],
//               "totalOccurrences": 0
//             }
//           },
//           "interpretation": "No spoofed domains were provided. Risk currently minimal."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-21T11:50:37.403953"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "964a96595f9f49149d3eba361276425e",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T11:40:20.125532",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T11:43:09.935326",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 47.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-21T11:43:09.935326"
//   },
//   {
//     "searchQuery": "sikhchannel.net",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "182d0d6a42b24e758d67f53fa89a711e",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T11:38:52.551494",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 0,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 0,
//               "weight": 0.3,
//               "contribution": 0
//             },
//             "passwordExposureRate": {
//               "score": 0,
//               "weight": 0.25,
//               "contribution": 0
//             },
//             "recentBreachActivity": {
//               "score": 0,
//               "weight": 0.2,
//               "contribution": 0
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 0,
//               "weight": 0.1,
//               "contribution": 0
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T11:38:52.567883",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 0,
//           "severity": "low",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 0,
//               "domainsEvaluated": 0
//             },
//             "highestSeverityLevel": {
//               "level": "low",
//               "count": 0
//             },
//             "commonRiskFactors": {
//               "factors": [],
//               "totalOccurrences": 0
//             }
//           },
//           "interpretation": "No spoofed domains were provided. Risk currently minimal."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-21T11:38:52.567883"
//   },
//   {
//     "searchQuery": "sikhchannel.net",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "8f132ba5fb62417d918a90e02e243ff6",
//     "usecases": [
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T11:32:06.518931",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 0,
//           "severity": "low",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 0,
//               "domainsEvaluated": 0
//             },
//             "highestSeverityLevel": {
//               "level": "low",
//               "count": 0
//             },
//             "commonRiskFactors": {
//               "factors": [],
//               "totalOccurrences": 0
//             }
//           },
//           "interpretation": "No spoofed domains were provided. Risk currently minimal."
//         }
//       },
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T11:23:38.810218",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 0,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 0,
//               "weight": 0.3,
//               "contribution": 0
//             },
//             "passwordExposureRate": {
//               "score": 0,
//               "weight": 0.25,
//               "contribution": 0
//             },
//             "recentBreachActivity": {
//               "score": 0,
//               "weight": 0.2,
//               "contribution": 0
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 0,
//               "weight": 0.1,
//               "contribution": 0
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-21T11:32:06.518931"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "bfbe2c275cc94b83ba4e6d698e443599",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T08:34:23.492578",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T08:36:36.547544",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {}
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T08:37:33.209093",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 47.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-21T08:37:33.209093"
//   },
//   {
//     "searchQuery": "sikhchannel.net",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "d8572d7bdcbd456295bbdce88c80d2f7",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T08:36:59.910541",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 0,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 0,
//               "weight": 0.3,
//               "contribution": 0
//             },
//             "passwordExposureRate": {
//               "score": 0,
//               "weight": 0.25,
//               "contribution": 0
//             },
//             "recentBreachActivity": {
//               "score": 0,
//               "weight": 0.2,
//               "contribution": 0
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 0,
//               "weight": 0.1,
//               "contribution": 0
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T08:36:59.935880",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 0,
//           "severity": "low",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 0,
//               "domainsEvaluated": 0
//             },
//             "highestSeverityLevel": {
//               "level": "low",
//               "count": 0
//             },
//             "commonRiskFactors": {
//               "factors": [],
//               "totalOccurrences": 0
//             }
//           },
//           "interpretation": "No spoofed domains were provided. Risk currently minimal."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-21T08:36:59.935880"
//   },
//   {
//     "searchQuery": "sikhchannel.net",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "21e8b6a448e94c5a915a06d2117249d9",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T08:35:16.489702",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 0,
//           "severity": "low",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 0,
//               "weight": 0.3,
//               "contribution": 0
//             },
//             "passwordExposureRate": {
//               "score": 0,
//               "weight": 0.25,
//               "contribution": 0
//             },
//             "recentBreachActivity": {
//               "score": 0,
//               "weight": 0.2,
//               "contribution": 0
//             },
//             "passwordSecurityQuality": {
//               "score": 0,
//               "weight": 0.15,
//               "contribution": 0
//             },
//             "breachSourceDiversity": {
//               "score": 0,
//               "weight": 0.1,
//               "contribution": 0
//             }
//           },
//           "interpretation": "Low risk level. Minimal credential exposure detected. Continue monitoring and maintain security best practices."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T08:35:16.460765",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 0,
//           "severity": "low",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 0,
//               "domainsEvaluated": 0
//             },
//             "highestSeverityLevel": {
//               "level": "low",
//               "count": 0
//             },
//             "commonRiskFactors": {
//               "factors": [],
//               "totalOccurrences": 0
//             }
//           },
//           "interpretation": "No spoofed domains were provided. Risk currently minimal."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-21T08:35:34.741197",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-21T08:35:34.741197"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "000f10e52a304256b2a8c04101b03b17",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-20T10:38:19.662786",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-20T10:40:45.752510",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-20T10:40:45.752510"
//   },
//   {
//     "searchQuery": "scowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "91105373e9e448f5a7c4d0af6e6511c9",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-20T10:38:01.534329",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 58.53,
//           "severity": "high",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 50,
//               "weight": 0.3,
//               "contribution": 15
//             },
//             "passwordExposureRate": {
//               "score": 100,
//               "weight": 0.25,
//               "contribution": 25
//             },
//             "recentBreachActivity": {
//               "score": 5.88,
//               "weight": 0.2,
//               "contribution": 1.18
//             },
//             "passwordSecurityQuality": {
//               "score": 100,
//               "weight": 0.15,
//               "contribution": 15
//             },
//             "breachSourceDiversity": {
//               "score": 23.52,
//               "weight": 0.1,
//               "contribution": 2.35
//             }
//           },
//           "interpretation": "High risk level. Significant credential exposures detected. Immediate action required to secure exposed accounts and prevent unauthorized access."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-20T10:38:01.534329"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "dd23222aaba7486da5f1cd7e5f7842db",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-20T08:28:30.139391",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-20T08:30:56.127810",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {
//           "overallScore": 47.5,
//           "severity": "medium",
//           "breakdown": {
//             "averageRiskScore": {
//               "score": 47.5,
//               "domainsEvaluated": 6
//             },
//             "highestSeverityLevel": {
//               "level": "medium",
//               "count": 5
//             },
//             "commonRiskFactors": {
//               "factors": [
//                 "Has A record (active host)",
//                 "Similar to sclowy.com (edit distance 1)",
//                 "Has MX (could receive phishing mail)"
//               ],
//               "totalOccurrences": 22
//             }
//           },
//           "interpretation": "Elevated spoofing activity detected; review highlighted domains promptly. Average risk score across 6 domain(s): 47.5. Most frequent risk indicators: Has A record (active host), Similar to sclowy.com (edit distance 1), Has MX (could receive phishing mail)."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-20T08:30:56.127810"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "df1ded815b6e4708aa71b438b4212205",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-19T13:41:04.790593",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-19T13:43:53.006208",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-19T13:43:53.006208"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "8ccd90da4eab40ca9490efef1d9d8db7",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-19T12:45:37.906997",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-19T12:46:00.081789",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-19T12:46:00.081789"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "09182ed215f04a6c8690a614183438d5",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-19T08:34:11.917779",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-19T08:34:36.181644",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-19T08:34:36.181644"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "d8a04dd43c2443be9a027e73e340fd07",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-18T16:44:17.305755",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-18T16:44:40.274673",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-18T16:44:40.274673"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "cf0874788e134becbbe4ed5094ade402",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-18T16:35:53.881311",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-18T16:36:24.015083",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-18T16:36:24.015083"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "fa39074b4bf74d22a173fda683625cc9",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-18T16:19:41.188463",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-18T16:19:53.912078",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-18T16:19:53.912078"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "320ee7db95284ff689b0f16e590203be",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-18T15:57:53.422681",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-18T15:58:11.687740",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-18T15:58:11.687740"
//   },
//   {
//     "searchQuery": "gyde.ai",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "b150a8aa818042e783f5c2d689406b8a",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-15T18:21:13.929279",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 71.87,
//           "severity": "high",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 100,
//               "weight": 0.3,
//               "contribution": 30
//             },
//             "passwordExposureRate": {
//               "score": 100,
//               "weight": 0.25,
//               "contribution": 25
//             },
//             "recentBreachActivity": {
//               "score": 57.14,
//               "weight": 0.2,
//               "contribution": 11.43
//             },
//             "passwordSecurityQuality": {
//               "score": 25,
//               "weight": 0.15,
//               "contribution": 3.75
//             },
//             "breachSourceDiversity": {
//               "score": 16.9,
//               "weight": 0.1,
//               "contribution": 1.69
//             }
//           },
//           "interpretation": "High risk level. Significant credential exposures detected. Immediate action required to secure exposed accounts and prevent unauthorized access."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-15T18:25:08.249196",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-15T18:25:08.249196"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "38b5c74c2dab434aafac2e6bc428dfca",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-15T18:19:19.032761",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-15T18:19:19.032761"
//   },
//   {
//     "searchQuery": "spectraforce.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "646b3e3492494509bfa0a195c25bd4b0",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-14T14:53:30.539808",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 53.73,
//           "severity": "high",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 100,
//               "weight": 0.3,
//               "contribution": 30
//             },
//             "passwordExposureRate": {
//               "score": 43.1,
//               "weight": 0.25,
//               "contribution": 10.78
//             },
//             "recentBreachActivity": {
//               "score": 20.35,
//               "weight": 0.2,
//               "contribution": 4.07
//             },
//             "passwordSecurityQuality": {
//               "score": 36,
//               "weight": 0.15,
//               "contribution": 5.4
//             },
//             "breachSourceDiversity": {
//               "score": 34.81,
//               "weight": 0.1,
//               "contribution": 3.48
//             }
//           },
//           "interpretation": "High risk level. Significant credential exposures detected. Immediate action required to secure exposed accounts and prevent unauthorized access."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-14T14:59:39.272870",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-14T14:59:39.272870"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "3d194f9e5c55467ea32079481ec7e91b",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-14T14:05:57.518792",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-14T14:05:57.518792"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "3a36de2adf214b2cbcbe6a7aeef7acd2",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-14T13:44:00.715372",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-14T13:44:00.715372"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "30e12ea83cea46638a5cb574fadd2534",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-14T13:38:32.187512",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-14T13:38:32.187512"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "9e57ce3a9c554e978d556790479ea112",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-14T13:01:39.708556",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-14T13:01:39.708556"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "8d6ef42037614fc8b433bf760575c760",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-14T11:58:10.381395",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Threat Actor Infrastructure Mapping",
//         "usecaseId": "infrastructure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-14T12:00:54.515258",
//         "description": "Assets and infrastructure controlled by threat actors",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-14T12:00:54.515258"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "29f07d63ade245fcac6ab0cbb923b550",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-14T11:57:48.059231",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       },
//       {
//         "name": "Spoofed Domain & Brand Impersonation Risk",
//         "usecaseId": "spoofed_domains",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-14T12:00:09.423929",
//         "description": "Look-alike domains, fake profiles, brand misuse",
//         "riskScore": {}
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-14T12:00:09.423929"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "4d96f9df8cc14d7489f95152645ad18f",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-14T11:52:29.825542",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 49.7,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 37.5,
//               "weight": 0.3,
//               "contribution": 11.25
//             },
//             "passwordExposureRate": {
//               "score": 83.33,
//               "weight": 0.25,
//               "contribution": 20.83
//             },
//             "recentBreachActivity": {
//               "score": 8.92,
//               "weight": 0.2,
//               "contribution": 1.78
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.88,
//               "weight": 0.1,
//               "contribution": 3.09
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-14T11:52:29.825542"
//   },
//   {
//     "searchQuery": "sclowy.com",
//     "inputType": "domain",
//     "company_url": null,
//     "sessionId": "069d3d2a80594f3ab28e358940ee80f4",
//     "usecases": [
//       {
//         "name": "Credential Exposure & Identity Leakage",
//         "usecaseId": "credential_exposure",
//         "status": "COMPLETED",
//         "progress": 100,
//         "completedAt": "2025-11-14T11:52:19.941006",
//         "description": "Leaked credentials in public dumps",
//         "riskScore": {
//           "overallScore": 44.1,
//           "severity": "medium",
//           "breakdown": {
//             "criticalRisk": {
//               "score": 31.03,
//               "weight": 0.3,
//               "contribution": 9.31
//             },
//             "passwordExposureRate": {
//               "score": 68.97,
//               "weight": 0.25,
//               "contribution": 17.24
//             },
//             "recentBreachActivity": {
//               "score": 8.78,
//               "weight": 0.2,
//               "contribution": 1.76
//             },
//             "passwordSecurityQuality": {
//               "score": 85,
//               "weight": 0.15,
//               "contribution": 12.75
//             },
//             "breachSourceDiversity": {
//               "score": 30.37,
//               "weight": 0.1,
//               "contribution": 3.04
//             }
//           },
//           "interpretation": "Medium risk level. Some credential exposures detected. Review exposed accounts and consider implementing additional security measures."
//         }
//       }
//     ],
//     "status": "COMPLETED",
//     "completed_at": "2025-11-14T11:52:19.941006"
//   }
// ]

// Circular progress component
function CircularProgress({ score, size = 48 }: { score: number; size?: number }) {
  const strokeWidth = 3
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="rotate-[-90deg]" width={size} height={size}>
        <circle
          className="stroke-secondary"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className={cn("transition-all duration-500", getScoreRingColor(score))}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: offset,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={cn("text-sm font-bold", getScoreColor(score))}>{score.toFixed(1)}</span>
      </div>
    </div>
  )
}

type SearchHistoryProps = {
  historyLoading: boolean;
  scanHistory: any[];
  deleteSearchHistory: (sessionId: string) => void;
};

const SearchHistory = ({
  historyLoading,
  scanHistory,
  deleteSearchHistory,
}: SearchHistoryProps) => {
  const { theme } = useTheme();
  const router = useRouter();

  const getFaviconUrl = (query: string) => {
    if (!query?.trim()) return "/icon/globe-search.svg";

    try {
      const normalizedUrl = /^https?:\/\//i.test(query) ? query : `https://${query}`;
      const hostname = new URL(normalizedUrl).hostname;
      return `https://www.google.com/s2/favicons?domain=${hostname}&sz=64`;
    } catch {
      return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(query)}&sz=64`;
    }
  };

  //   console.log("scanHistory", scanHistory);

  return (
    <>
      {historyLoading ? (
        <div className="flex justify-center items-center  py-10 min-h-[calc(60vh-200px)]">
          <ClassicLoader />
        </div>
      ) : (
        <div className="search-history">
          <h2 className="">Search History</h2>
          {/* <Table className="w-full dashboard-table mt-5" containerClassName="max-h-[400px] overflow-y-auto">
                  <TableCaption className="text-[var(--theme-text-secondary)]">A list of your recent scans.</TableCaption>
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
                      <TableHead className="w-[100px] text-center">
                        Results
                      </TableHead>
                      <TableHead className="w-[70px] text-center">
                        Actions
                      </TableHead>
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
                          {history?.usecases?.map((usecase: any) => (
                            <>
                              <div
                                className="flex justify-between mb-1 items-center border border-[#cccccc3b] rounded-lg p-2"
                                key={usecase?.name}
                              >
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
                                  <span className="text-[var(--theme-text)] text-[10px]">
                                    {usecase.name}
                                  </span>
                                </p>
                                {usecase?.riskScore?.overallScore && (
                                  <p className="text-[var(--theme-text-secondary)] text-[10px]">
                                    {usecase?.riskScore?.overallScore.toFixed(
                                      0
                                    )}{" "}
                                    <span className="text-[var(--theme-text-secondary)]">/ 100</span>
                                  </p>
                                )}
                              </div>
                            </>
                          ))}
                        </TableCell>
                        <TableCell className="text-right  gap-2 align-middle">
                          {history.status === "COMPLETED" ? (
                            <button
                              className="text-blue-400 hover:underline"
                              onClick={() => {
                                router.push(
                                  `/dashboard?sessionId=${history.sessionId
                                  }&inputType=${history.inputType
                                  }&searchQuery=${history.searchQuery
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
                        <TableCell className="w-[70px] align-middle">
                          <span
                            onClick={() => {
                              deleteSearchHistory(history.sessionId);
                            }}
                            className="cursor-pointer flex justify-center w-full "
                          >
                            <MdOutlineDelete
                              size={20}
                              className="text-red-500"
                            />
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table> */}
          <Table className="dashboard-table" containerClassName="max-h-[400px] overflow-y-auto mt-3">
            <TableHeader >
              <TableRow>
                <TableHead className="w-[30%]">Domain</TableHead>
                <TableHead className="w-[10%]">Score</TableHead>
                <TableHead className="w-[50%]">
                  <p className="flex items-center justify-between gap-2">
                    <span>Usecases</span>
                    {/* <span>Risk Score</span> */}
                  </p>
                </TableHead>
                <TableHead className="w-[10%] text-center">Actions</TableHead>
              </TableRow>

            </TableHeader>
            <TableBody>
              {scanHistory.map((history: any) => (
                <TableRow key={history.sessionId}>
                  <TableCell className="w-[30%]">
                    <p className="flex items-center gap-2">
                      <span className=" bg-[var(--table-border)] rounded-md p-1 w-[35px] h-[35px] flex items-center justify-center">
                        <Image
                          src={getFaviconUrl(history.searchQuery)}
                          alt="domain-logo"
                          width={25}
                          height={25}
                          unoptimized
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "/icon/globe-search.svg";
                          }}
                        />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-sm font-medium">{history.searchQuery}</span>
                        <span className="text-sm text-gray-500">
                          {(() => {
                            const raw = history.completed_at;
                            if (!raw) return "Unknown date";
                            const dateObj = new Date(raw);
                            if (isNaN(dateObj.getTime())) return "Invalid date";
                            return dateObj.toLocaleString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "2-digit",
                              hour: "2-digit",
                              minute: "2-digit",
                              hour12: true,
                            }).replace(",", "").replace(/(\d{4}) at/, "$1 at");
                          })()}
                        </span>

                      </span>

                    </p>
                  </TableCell>
                  <TableCell className="w-[10%]">
                    {(() => {
                      const scores = history.usecases.map((usecase: any) => usecase.riskScore.overallScore);
                      if (scores.length === 0) return "N/A";
                      const avg = scores.reduce((a: number, b: number) => a + b, 0) / scores.length;
                      return <CircularProgress score={avg} size={44} />;
                    })()}
                  </TableCell>

                  <TableCell className="w-[50%]">
                    <p className="flex flex-col gap-2">
                      {history.usecases.map((usecase: any) =>
                        <span key={usecase.usecaseId}
                          className={`text-sm text-[var(--theme-text-secondary)] flex items-center gap-2 bg-[var(--table-header-bg)] rounded-sm p-1 px-3 border-0 border-l-4 ${usecase.usecaseId === "spoofed_domains" ? "border-l-[#dd8b47]" : usecase.usecaseId === "infrastructure" ? "border-l-[#5e68f0]" : "border-l-[#7737df]"}`}>
                          {
                            usecase.usecaseId === "spoofed_domains" ?
                              <FiGlobe size={16} className="mr-1 text-[#dd8b47]" /> : usecase.usecaseId === "infrastructure" ?
                                <FaServer size={16} className="mr-1 text-[#5e68f0]" /> :
                                <BsPersonFillExclamation size={16} className="mr-1 text-[#7737df]" />
                          }
                          {/* <FaUserLock size={16} className="mr-1 text-[#dd8b47]" /> */}
                          {usecase.name}
                          {
                            <span className={cn("ml-auto font-bold", getScoreColor(usecase.riskScore?.overallScore ?? 0))}>
                              {typeof usecase.riskScore?.overallScore === "number"
                                ? usecase.riskScore.overallScore.toFixed(1)
                                : "N/A"}
                            </span>

                          }
                        </span>)}
                    </p>
                  </TableCell>
                  <TableCell className="w-[10%] ">
                    <p className="flex items-center gap-2 justify-center">

                      <button className="text-[var(--theme-text)] hover:underline flex items-center" onClick={() => {
                        router.push(`/dashboard?sessionId=${history.sessionId}&inputType=${history.inputType}&searchQuery=${history.searchQuery}&useCases=${history.usecases.map((usecase: any) => usecase.usecaseId).join(",")}`);
                      }}><FaEye size={20} className="mr-1 text-[var(--theme-color)]" /> View </button>
                      <button className="text-[var(--critical)] hover:underline flex items-center" onClick={() => {
                        deleteSearchHistory(history.sessionId);
                      }}><MdOutlineDelete size={24} className="ml-4 " /> </button>
                    </p>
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

export default SearchHistory;
