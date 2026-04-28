import { AnimatedCircularProgressBar } from '@/components/ui/animated-circular-progress-bar'
import { Tabs } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import React, { useState } from 'react'
import { motion } from "motion/react";
import { CheckCircle, AlertTriangle, Globe, Key, Mail, Server, Shield, FileText, Lock } from 'lucide-react';
import { DnsSecuritySectionsOverview } from './DnsSeciritySectionsOverview';
import QuickFindings from './QuickFindings';
import SecirityFindings from './SecirityFindings';
import DnsChecks from './DnsChecks';
import DnsSummary from './DnsSummary';


const mockData = {
    "meta": {
        "domain": "sclowy.com",
        "resolver": "8.8.8.8",
        "timestamp": "2026-04-15T13:40:45.274910+00:00",
        "scriptVersion": "2.0.0",
        "generatedBy": "Invoke-DNSAudit / InfosecK2K (python)"
    },
    "summary": {
        "score": 56,
        "grade": "D",
        "pass": 23,
        "fail": 8,
        "warn": 10,
        "info": 7,
        "total": 48
    },
    "sections": [
        {
            "section": "Zone Transfer",
            "pass": 3,
            "fail": 0,
            "warn": 0,
            "checks": [
                {
                    "id": "ZT-001",
                    "section": "Zone Transfer",
                    "name": "AXFR blocked (ns56.domaincontrol.com)",
                    "status": "PASS",
                    "detail": "Refused",
                    "remediation": "Restrict AXFR to authorised secondary NS IPs only",
                    "data": {
                        "nameserver": "ns56.domaincontrol.com",
                        "allowed": false
                    }
                },
                {
                    "id": "ZT-001",
                    "section": "Zone Transfer",
                    "name": "AXFR blocked (ns55.domaincontrol.com)",
                    "status": "PASS",
                    "detail": "Refused",
                    "remediation": "Restrict AXFR to authorised secondary NS IPs only",
                    "data": {
                        "nameserver": "ns55.domaincontrol.com",
                        "allowed": false
                    }
                },
                {
                    "id": "ZT-002",
                    "section": "Zone Transfer",
                    "name": "ANY query amplification",
                    "status": "PASS",
                    "detail": "0 records returned",
                    "remediation": "Configure minimal responses to ANY queries",
                    "data": {
                        "recordCount": 0
                    }
                }
            ]
        },
        {
            "section": "Nameserver Security",
            "pass": 5,
            "fail": 1,
            "warn": 0,
            "checks": [
                {
                    "id": "NS-001",
                    "section": "Nameserver Security",
                    "name": "NS count >= 2",
                    "status": "PASS",
                    "detail": "2 NS record(s)",
                    "remediation": "Add at least two authoritative nameservers",
                    "data": {
                        "count": 2,
                        "hosts": [
                            "ns56.domaincontrol.com",
                            "ns55.domaincontrol.com"
                        ]
                    }
                },
                {
                    "id": "NS-002",
                    "section": "Nameserver Security",
                    "name": "NS on diverse ASNs",
                    "status": "INFO",
                    "detail": "0 unique ASN(s) across 2 NS hosts",
                    "remediation": "Use nameservers from different ASNs",
                    "data": {
                        "asnMap": {},
                        "ipMap": {
                            "ns56.domaincontrol.com": "173.201.75.28",
                            "ns55.domaincontrol.com": "97.74.107.28"
                        }
                    }
                },
                {
                    "id": "NS-003",
                    "section": "Nameserver Security",
                    "name": "No lame delegations",
                    "status": "FAIL",
                    "detail": "Lame NS: ns56.domaincontrol.com, ns55.domaincontrol.com",
                    "remediation": "Remove/fix lame nameserver entries",
                    "data": {
                        "lameNameservers": [
                            "ns56.domaincontrol.com",
                            "ns55.domaincontrol.com"
                        ]
                    }
                },
                {
                    "id": "NS-004",
                    "section": "Nameserver Security",
                    "name": "SOA serial drift",
                    "status": "PASS",
                    "detail": "All NS in sync",
                    "remediation": "Fix zone replication drift",
                    "data": {
                        "serialMap": {},
                        "maxDrift": 0
                    }
                },
                {
                    "id": "NS-005",
                    "section": "Nameserver Security",
                    "name": "Open resolver blocked",
                    "status": "PASS",
                    "detail": "Recursive queries refused",
                    "remediation": "Restrict recursion",
                    "data": {
                        "testedNS": "ns56.domaincontrol.com",
                        "isOpen": false
                    }
                },
                {
                    "id": "NS-006",
                    "section": "Nameserver Security",
                    "name": "SOA uses generic admin email",
                    "status": "PASS",
                    "detail": "Admin contact: dns.jomax.net.",
                    "remediation": "Use role-based alias",
                    "data": {
                        "adminEmail": "dns.jomax.net.",
                        "isGeneric": true
                    }
                },
                {
                    "id": "NS-007",
                    "section": "Nameserver Security",
                    "name": "NS accepts TCP/53",
                    "status": "PASS",
                    "detail": "TCP/53 open on ns56.domaincontrol.com",
                    "remediation": "Enable TCP/53 on authoritative DNS",
                    "data": {
                        "nameserver": "ns56.domaincontrol.com",
                        "tcpOpen": true
                    }
                }
            ]
        },
        {
            "section": "DNSSEC",
            "pass": 0,
            "fail": 3,
            "warn": 1,
            "checks": [
                {
                    "id": "DS-001",
                    "section": "DNSSEC",
                    "name": "DNSSEC DS record at parent",
                    "status": "FAIL",
                    "detail": "No DS — zone responses can be forged",
                    "remediation": "Publish DS record at registrar",
                    "data": {
                        "present": false
                    }
                },
                {
                    "id": "DS-002",
                    "section": "DNSSEC",
                    "name": "DNSKEY present in zone",
                    "status": "FAIL",
                    "detail": "No DNSKEY",
                    "remediation": "Enable DNSSEC signing",
                    "data": {
                        "present": false
                    }
                },
                {
                    "id": "DS-004",
                    "section": "DNSSEC",
                    "name": "RRSIG signatures present",
                    "status": "FAIL",
                    "detail": "No RRSIG — records unsigned",
                    "remediation": "Enable zone signing",
                    "data": {
                        "present": false
                    }
                },
                {
                    "id": "DS-006",
                    "section": "DNSSEC",
                    "name": "NSEC3 (prevents zone walking)",
                    "status": "WARN",
                    "detail": "Denial-of-existence type: Unknown",
                    "remediation": "Switch to NSEC3",
                    "data": {
                        "nsecType": "Unknown"
                    }
                }
            ]
        },
        {
            "section": "SPF",
            "pass": 5,
            "fail": 0,
            "warn": 0,
            "checks": [
                {
                    "id": "SPF-001",
                    "section": "SPF",
                    "name": "SPF record exists",
                    "status": "PASS",
                    "detail": "SPF found",
                    "remediation": "Publish SPF TXT record",
                    "data": {
                        "count": 1
                    }
                },
                {
                    "id": "SPF-002",
                    "section": "SPF",
                    "name": "Exactly one SPF record",
                    "status": "PASS",
                    "detail": "1 SPF record(s)",
                    "remediation": "Merge SPF into single TXT record",
                    "data": {
                        "count": 1
                    }
                },
                {
                    "id": "SPF-003",
                    "section": "SPF",
                    "name": "SPF policy strength",
                    "status": "PASS",
                    "detail": "Policy: hardfail",
                    "remediation": "Use -all hardfail policy",
                    "data": {
                        "policy": "hardfail",
                        "rawSpf": "b'v=spf1 include:spf.protection.outlook.com -all'"
                    }
                },
                {
                    "id": "SPF-004",
                    "section": "SPF",
                    "name": "SPF recursive lookup count <= 10",
                    "status": "PASS",
                    "detail": "1 recursive DNS lookups — includes nested include: chains",
                    "remediation": "Flatten SPF includes to reduce lookups",
                    "data": {
                        "lookupCount": 1,
                        "visitedDomains": [
                            "spf.protection.outlook.com"
                        ]
                    }
                },
                {
                    "id": "SPF-005",
                    "section": "SPF",
                    "name": "SPF no deprecated ptr mechanism",
                    "status": "PASS",
                    "detail": "No ptr",
                    "remediation": "Replace ptr with ip/include",
                    "data": {
                        "hasPTR": false
                    }
                }
            ]
        },
        {
            "section": "DMARC",
            "pass": 3,
            "fail": 1,
            "warn": 1,
            "checks": [
                {
                    "id": "DM-001",
                    "section": "DMARC",
                    "name": "DMARC record exists",
                    "status": "PASS",
                    "detail": "DMARC found",
                    "remediation": "Publish DMARC record",
                    "data": {
                        "present": true
                    }
                },
                {
                    "id": "DM-002",
                    "section": "DMARC",
                    "name": "DMARC policy",
                    "status": "FAIL",
                    "detail": "p=none",
                    "remediation": "Progress to p=reject",
                    "data": {
                        "policy": "none"
                    }
                },
                {
                    "id": "DM-003",
                    "section": "DMARC",
                    "name": "DMARC pct=100",
                    "status": "PASS",
                    "detail": "pct=100",
                    "remediation": "Increase pct to 100",
                    "data": {
                        "pct": 100
                    }
                },
                {
                    "id": "DM-004",
                    "section": "DMARC",
                    "name": "DMARC subdomain policy (sp=)",
                    "status": "WARN",
                    "detail": "sp=inherited",
                    "remediation": "Set sp=reject",
                    "data": {
                        "subdomainPolicy": "inherited"
                    }
                },
                {
                    "id": "DM-005",
                    "section": "DMARC",
                    "name": "DMARC aggregate reporting (rua=)",
                    "status": "PASS",
                    "detail": "rua configured — aggregate reports enabled",
                    "remediation": "Add rua reporting address",
                    "data": {
                        "hasRua": true,
                        "hasRuf": false,
                        "rawDmarc": "b'v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com'"
                    }
                }
            ]
        },
        {
            "section": "DKIM",
            "pass": 1,
            "fail": 0,
            "warn": 3,
            "checks": [
                {
                    "id": "DK-001",
                    "section": "DKIM",
                    "name": "DKIM key(s) present",
                    "status": "PASS",
                    "detail": "3 selector(s) found: mail, s1, s2",
                    "remediation": "Configure DKIM signing and publish key",
                    "data": {
                        "foundSelectors": [
                            "mail",
                            "s1",
                            "s2"
                        ]
                    }
                },
                {
                    "id": "DK-002",
                    "section": "DKIM",
                    "name": "DKIM key strength (mail)",
                    "status": "WARN",
                    "detail": "~1296 bits estimated",
                    "remediation": "Use 2048-bit (or stronger) DKIM keys",
                    "data": {
                        "selector": "mail",
                        "estimatedBits": 1296,
                        "revoked": false
                    }
                },
                {
                    "id": "DK-002",
                    "section": "DKIM",
                    "name": "DKIM key strength (s1)",
                    "status": "WARN",
                    "detail": "~1446 bits estimated",
                    "remediation": "Use 2048-bit (or stronger) DKIM keys",
                    "data": {
                        "selector": "s1",
                        "estimatedBits": 1446,
                        "revoked": false
                    }
                },
                {
                    "id": "DK-002",
                    "section": "DKIM",
                    "name": "DKIM key strength (s2)",
                    "status": "WARN",
                    "detail": "~1446 bits estimated",
                    "remediation": "Use 2048-bit (or stronger) DKIM keys",
                    "data": {
                        "selector": "s2",
                        "estimatedBits": 1446,
                        "revoked": false
                    }
                }
            ]
        },
        {
            "section": "Advanced Email Security",
            "pass": 0,
            "fail": 1,
            "warn": 3,
            "checks": [
                {
                    "id": "EM-001",
                    "section": "Advanced Email Security",
                    "name": "MTA-STS record",
                    "status": "FAIL",
                    "detail": "No MTA-STS — SMTP downgrade/MITM attacks possible",
                    "remediation": "Publish _mta-sts TXT + policy file",
                    "data": {
                        "present": false
                    }
                },
                {
                    "id": "EM-002",
                    "section": "Advanced Email Security",
                    "name": "TLS-RPT record",
                    "status": "WARN",
                    "detail": "No TLS-RPT — SMTP TLS failures unreported",
                    "remediation": "Add _smtp._tls TXT record",
                    "data": {
                        "present": false
                    }
                },
                {
                    "id": "EM-003",
                    "section": "Advanced Email Security",
                    "name": "MX redundancy (>= 2)",
                    "status": "WARN",
                    "detail": "1 MX record(s)",
                    "remediation": "Add secondary MX for failover",
                    "data": {
                        "count": 1,
                        "records": [
                            {
                                "priority": 0,
                                "host": "sclowy-com.mail.protection.outlook.com"
                            }
                        ]
                    }
                },
                {
                    "id": "EM-004",
                    "section": "Advanced Email Security",
                    "name": "PTR matches primary MX",
                    "status": "WARN",
                    "detail": "IP 52.101.124.117 -> PTR: mail-tydpr03cu00105.inbound.protection.outlook.com.",
                    "remediation": "Set PTR to match MX hostname",
                    "data": {
                        "mxHost": "sclowy-com.mail.protection.outlook.com",
                        "mxIP": "52.101.124.117",
                        "ptrHost": "mail-tydpr03cu00105.inbound.protection.outlook.com.",
                        "matches": false
                    }
                },
                {
                    "id": "EM-005",
                    "section": "Advanced Email Security",
                    "name": "BIMI brand indicator",
                    "status": "INFO",
                    "detail": "No BIMI (requires p=reject DMARC first)",
                    "remediation": "Publish BIMI after DMARC reject",
                    "data": {
                        "present": false
                    }
                }
            ]
        },
        {
            "section": "Certificate & Web DNS",
            "pass": 0,
            "fail": 1,
            "warn": 0,
            "checks": [
                {
                    "id": "CW-001",
                    "section": "Certificate & Web DNS",
                    "name": "CAA record present",
                    "status": "FAIL",
                    "detail": "No CAA — any CA can issue certs for sclowy.com",
                    "remediation": "Publish CAA restricting authorized CAs",
                    "data": {
                        "present": false
                    }
                },
                {
                    "id": "CW-002",
                    "section": "Certificate & Web DNS",
                    "name": "TLSA/DANE for HTTPS",
                    "status": "INFO",
                    "detail": "No TLSA — cert pinning not enforced via DNS",
                    "remediation": "Publish TLSA if using DANE",
                    "data": {
                        "present": false
                    }
                },
                {
                    "id": "CW-003",
                    "section": "Certificate & Web DNS",
                    "name": "TLSA/DANE for SMTP",
                    "status": "INFO",
                    "detail": "No TLSA for SMTP — opportunistic TLS only",
                    "remediation": "Configure DANE TLSA for SMTP",
                    "data": {
                        "mxHost": "sclowy-com.mail.protection.outlook.com",
                        "present": false
                    }
                },
                {
                    "id": "CW-004",
                    "section": "Certificate & Web DNS",
                    "name": "HTTPS SVCB record",
                    "status": "INFO",
                    "detail": "No HTTPS record — ECH and alt-svc not advertised via DNS",
                    "remediation": "Publish HTTPS SVCB record",
                    "data": {
                        "present": false
                    }
                }
            ]
        },
        {
            "section": "Infrastructure Exposure",
            "pass": 2,
            "fail": 1,
            "warn": 1,
            "checks": [
                {
                    "id": "IE-001",
                    "section": "Infrastructure Exposure",
                    "name": "No wildcard DNS",
                    "status": "PASS",
                    "detail": "NXDOMAIN for random subdomain",
                    "remediation": "Remove wildcard records if unnecessary",
                    "data": {
                        "tested": "wc-test-1776260438.sclowy.com",
                        "resolved": false
                    }
                },
                {
                    "id": "IE-002",
                    "section": "Infrastructure Exposure",
                    "name": "Sensitive subdomains hidden",
                    "status": "FAIL",
                    "detail": "Resolving: mail, owa, webmail, autodiscover, ftp",
                    "remediation": "Remove decommissioned sensitive DNS entries",
                    "data": {
                        "exposed": [
                            "mail",
                            "owa",
                            "webmail",
                            "autodiscover",
                            "ftp"
                        ]
                    }
                },
                {
                    "id": "IE-003",
                    "section": "Infrastructure Exposure",
                    "name": "No dangling CNAMEs",
                    "status": "PASS",
                    "detail": "All CNAMEs resolve",
                    "remediation": "Remove dangling CNAME records",
                    "data": {
                        "dangling": []
                    }
                },
                {
                    "id": "IE-004",
                    "section": "Infrastructure Exposure",
                    "name": "Autodiscover exposure",
                    "status": "WARN",
                    "detail": "autodiscover.sclowy.com resolves",
                    "remediation": "Ensure autodiscover endpoint is intentional and secure",
                    "data": {
                        "aRecord": true,
                        "srvRecord": false
                    }
                },
                {
                    "id": "IE-005",
                    "section": "Infrastructure Exposure",
                    "name": "IPv6 AAAA record",
                    "status": "INFO",
                    "detail": "No AAAA record",
                    "remediation": "Configure IPv6 where applicable",
                    "data": {
                        "present": false
                    }
                },
                {
                    "id": "IE-006",
                    "section": "Infrastructure Exposure",
                    "name": "TXT record hygiene",
                    "status": "INFO",
                    "detail": "2 TXT records — 1 unrecognised",
                    "remediation": "Audit and remove stale TXT records",
                    "data": {
                        "totalCount": 2,
                        "unknownRecords": [
                            "b'brevo-code:4687919215120305181465aefa79ad79'"
                        ]
                    }
                }
            ]
        },
        {
            "section": "Blacklist / Reputation",
            "pass": 2,
            "fail": 0,
            "warn": 0,
            "checks": [
                {
                    "id": "BL-001",
                    "section": "Blacklist / Reputation",
                    "name": "Domain A record IP not on DNSBL",
                    "status": "PASS",
                    "detail": "159.65.201.6 clean",
                    "remediation": "Investigate and request delisting",
                    "data": {
                        "ip": "159.65.201.6",
                        "listedOn": []
                    }
                },
                {
                    "id": "BL-002",
                    "section": "Blacklist / Reputation",
                    "name": "MX IP not on DNSBL",
                    "status": "PASS",
                    "detail": "52.101.124.117 clean",
                    "remediation": "Coordinate with mail provider to delist MX IP",
                    "data": {
                        "ip": "52.101.124.117",
                        "listedOn": []
                    }
                }
            ]
        },
        {
            "section": "Compliance & Governance",
            "pass": 2,
            "fail": 0,
            "warn": 1,
            "checks": [
                {
                    "id": "CG-001",
                    "section": "Compliance & Governance",
                    "name": "A record TTL (300–86400s)",
                    "status": "PASS",
                    "detail": "TTL = 3600 seconds",
                    "remediation": "Use around 3600s for normal operation",
                    "data": {
                        "ttl": 3600
                    }
                },
                {
                    "id": "CG-002",
                    "section": "Compliance & Governance",
                    "name": "SOA minimum TTL >= 300s",
                    "status": "PASS",
                    "detail": "SOA minimum (negative cache TTL) = 600 seconds",
                    "remediation": "Set SOA minimum >= 300s",
                    "data": {
                        "soaMinimum": 600
                    }
                },
                {
                    "id": "CG-003",
                    "section": "Compliance & Governance",
                    "name": "security.txt DNS record",
                    "status": "WARN",
                    "detail": "No _security TXT — no public vulnerability disclosure path",
                    "remediation": "Publish _security TXT and /.well-known/security.txt",
                    "data": {
                        "present": false
                    }
                }
            ]
        }
    ],
    "findings": [
        {
            "id": "NS-003",
            "section": "Nameserver Security",
            "name": "No lame delegations",
            "status": "FAIL",
            "detail": "Lame NS: ns56.domaincontrol.com, ns55.domaincontrol.com",
            "remediation": "Remove/fix lame nameserver entries",
            "data": {
                "lameNameservers": [
                    "ns56.domaincontrol.com",
                    "ns55.domaincontrol.com"
                ]
            }
        },
        {
            "id": "DS-001",
            "section": "DNSSEC",
            "name": "DNSSEC DS record at parent",
            "status": "FAIL",
            "detail": "No DS — zone responses can be forged",
            "remediation": "Publish DS record at registrar",
            "data": {
                "present": false
            }
        },
        {
            "id": "DS-002",
            "section": "DNSSEC",
            "name": "DNSKEY present in zone",
            "status": "FAIL",
            "detail": "No DNSKEY",
            "remediation": "Enable DNSSEC signing",
            "data": {
                "present": false
            }
        },
        {
            "id": "DS-004",
            "section": "DNSSEC",
            "name": "RRSIG signatures present",
            "status": "FAIL",
            "detail": "No RRSIG — records unsigned",
            "remediation": "Enable zone signing",
            "data": {
                "present": false
            }
        },
        {
            "id": "DS-006",
            "section": "DNSSEC",
            "name": "NSEC3 (prevents zone walking)",
            "status": "WARN",
            "detail": "Denial-of-existence type: Unknown",
            "remediation": "Switch to NSEC3",
            "data": {
                "nsecType": "Unknown"
            }
        },
        {
            "id": "DM-002",
            "section": "DMARC",
            "name": "DMARC policy",
            "status": "FAIL",
            "detail": "p=none",
            "remediation": "Progress to p=reject",
            "data": {
                "policy": "none"
            }
        },
        {
            "id": "DM-004",
            "section": "DMARC",
            "name": "DMARC subdomain policy (sp=)",
            "status": "WARN",
            "detail": "sp=inherited",
            "remediation": "Set sp=reject",
            "data": {
                "subdomainPolicy": "inherited"
            }
        },
        {
            "id": "DK-002",
            "section": "DKIM",
            "name": "DKIM key strength (mail)",
            "status": "WARN",
            "detail": "~1296 bits estimated",
            "remediation": "Use 2048-bit (or stronger) DKIM keys",
            "data": {
                "selector": "mail",
                "estimatedBits": 1296,
                "revoked": false
            }
        },
        {
            "id": "DK-002",
            "section": "DKIM",
            "name": "DKIM key strength (s1)",
            "status": "WARN",
            "detail": "~1446 bits estimated",
            "remediation": "Use 2048-bit (or stronger) DKIM keys",
            "data": {
                "selector": "s1",
                "estimatedBits": 1446,
                "revoked": false
            }
        },
        {
            "id": "DK-002",
            "section": "DKIM",
            "name": "DKIM key strength (s2)",
            "status": "WARN",
            "detail": "~1446 bits estimated",
            "remediation": "Use 2048-bit (or stronger) DKIM keys",
            "data": {
                "selector": "s2",
                "estimatedBits": 1446,
                "revoked": false
            }
        },
        {
            "id": "EM-001",
            "section": "Advanced Email Security",
            "name": "MTA-STS record",
            "status": "FAIL",
            "detail": "No MTA-STS — SMTP downgrade/MITM attacks possible",
            "remediation": "Publish _mta-sts TXT + policy file",
            "data": {
                "present": false
            }
        },
        {
            "id": "EM-002",
            "section": "Advanced Email Security",
            "name": "TLS-RPT record",
            "status": "WARN",
            "detail": "No TLS-RPT — SMTP TLS failures unreported",
            "remediation": "Add _smtp._tls TXT record",
            "data": {
                "present": false
            }
        },
        {
            "id": "EM-003",
            "section": "Advanced Email Security",
            "name": "MX redundancy (>= 2)",
            "status": "WARN",
            "detail": "1 MX record(s)",
            "remediation": "Add secondary MX for failover",
            "data": {
                "count": 1,
                "records": [
                    {
                        "priority": 0,
                        "host": "sclowy-com.mail.protection.outlook.com"
                    }
                ]
            }
        },
        {
            "id": "EM-004",
            "section": "Advanced Email Security",
            "name": "PTR matches primary MX",
            "status": "WARN",
            "detail": "IP 52.101.124.117 -> PTR: mail-tydpr03cu00105.inbound.protection.outlook.com.",
            "remediation": "Set PTR to match MX hostname",
            "data": {
                "mxHost": "sclowy-com.mail.protection.outlook.com",
                "mxIP": "52.101.124.117",
                "ptrHost": "mail-tydpr03cu00105.inbound.protection.outlook.com.",
                "matches": false
            }
        },
        {
            "id": "CW-001",
            "section": "Certificate & Web DNS",
            "name": "CAA record present",
            "status": "FAIL",
            "detail": "No CAA — any CA can issue certs for sclowy.com",
            "remediation": "Publish CAA restricting authorized CAs",
            "data": {
                "present": false
            }
        },
        {
            "id": "IE-002",
            "section": "Infrastructure Exposure",
            "name": "Sensitive subdomains hidden",
            "status": "FAIL",
            "detail": "Resolving: mail, owa, webmail, autodiscover, ftp",
            "remediation": "Remove decommissioned sensitive DNS entries",
            "data": {
                "exposed": [
                    "mail",
                    "owa",
                    "webmail",
                    "autodiscover",
                    "ftp"
                ]
            }
        },
        {
            "id": "IE-004",
            "section": "Infrastructure Exposure",
            "name": "Autodiscover exposure",
            "status": "WARN",
            "detail": "autodiscover.sclowy.com resolves",
            "remediation": "Ensure autodiscover endpoint is intentional and secure",
            "data": {
                "aRecord": true,
                "srvRecord": false
            }
        },
        {
            "id": "CG-003",
            "section": "Compliance & Governance",
            "name": "security.txt DNS record",
            "status": "WARN",
            "detail": "No _security TXT — no public vulnerability disclosure path",
            "remediation": "Publish _security TXT and /.well-known/security.txt",
            "data": {
                "present": false
            }
        }
    ]

}

let tabList = [
    {
        title: "Overview",
        value: "overview"
    },
    {
        title: "Findings",
        value: "findings"
    },
    {
        title: "All Checks",
        value: "all-checks"
    },
    {
        title: "Summary",
        value: "summary"
    }
];

const sectionIcons = {
    "Zone Transfer": Shield,
    "Nameserver Security": Server,
    "DNSSEC": Lock,
    "SPF": Mail,
    "DMARC": Mail,
    "DKIM": Key,
    "Advanced Email Security": Mail,
    "Certificate & Web DNS": Globe,
    "Infrastructure Exposure": AlertTriangle,
    "Blacklist / Reputation": CheckCircle,
    "Compliance & Governance": FileText
}

const DnsSecurityAudit = ({ data, userType }: { data: any, userType: number }) => {
    const sections = data?.sections || []
    const [activeTab, setActiveTab] = useState(tabList[0]?.value || "");
    const [tabs, setTabs] = useState<typeof tabList>(tabList);



    const moveSelectedTabToTop = (idx: number) => {
        const newTabs = [...tabs];
        const selectedTab = newTabs.splice(idx, 1);
        newTabs.unshift(selectedTab[0]);
        // setTabs(newTabs);
        setActiveTab(newTabs[0]?.value || "");
    };

    // const [hovering, setHovering] = useState(false);
    console.log(activeTab);
    const dnsSummary = data?.summary;
    console.log(data);
    return (
        <div className="">
            <h2 className="dashboard-section-title mt-5">DNS Security Audit</h2>
            <p className="dashboard-section-description mb-2">
                OSINT Domain Analysis Report provides a comprehensive overview of the domain's security posture, including its DNS records, SSL/TLS configuration, and overall security risk.
            </p>
            <div className='grid grid-cols-3 lg:grid-cols-5 gap-4'>
                <div className='dashboard-card p-6 col-span-1'>
                    <AnimatedCircularProgressBar
                        max={100}
                        min={0}
                        value={dnsSummary?.score || 0}
                        gaugePrimaryColor={"var(--theme-color)" as string}
                        gaugeSecondaryColor={"var(--theme-card-bg)" as string}
                        className=""
                        severity={
                            dnsSummary?.grade === "A" ? "low" :
                                dnsSummary?.grade === "B" ? "medium" :
                                    dnsSummary?.grade === "C" ? "high" :
                                        dnsSummary?.grade === "D" ? "critical" :
                                            "low"
                        }
                        grade={dnsSummary?.grade || null}
                    />
                </div>
                <div className='dashboard-card p-6 col-span-2 lg:col-span-4'>
                    <h2>Audit Summary</h2>
                    <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4'>
                        <div className='py-2 px-6 border-l-2 border-[--theme-color] bg-[--table-header-bg] rounded-lg col-span-2'>
                            <h3 className='text-[--theme-text-label] text-[16px] font-medium'>All Checks</h3>
                            <p className='text-[--theme-text] text-[28px] font-bold'>{dnsSummary?.total || 0}</p>
                        </div>
                        <div className='py-2 px-6 border-l-2 border-[#3e63df] bg-[--table-header-bg] rounded-lg col-span-2'>
                            <h3 className='text-[--theme-text-label] text-[16px] font-medium'>Pass percentage</h3>
                            <p className='text-[--theme-text] text-[28px] font-bold'>{(dnsSummary?.pass / dnsSummary?.total * 100).toFixed(1) || 0}%</p>
                        </div>
                        <div className='py-2 px-6 border-l-2 border-[--low] bg-[--low-bg] rounded-lg'>
                            <h3 className='text-[--theme-text-label] text-[14px] font-medium'>Passed</h3>
                            <p className='text-[--theme-text] text-[24px] font-bold'>{dnsSummary?.pass || 0}</p>
                        </div>
                        <div className='py-2 px-6 border-l-2 border-[--high] bg-[--high-bg] rounded-lg'>
                            <h3 className='text-[--theme-text-label] text-[14px] font-medium'>Failed</h3>
                            <p className='text-[--theme-text] text-[24px] font-bold'>{dnsSummary?.fail || 0}</p>
                        </div>
                        <div className='py-2 px-6 border-l-2 border-[--medium] bg-[--medium-bg] rounded-lg'>
                            <h3 className='text-[--theme-text-label] text-[14px] font-medium'>Warnings</h3>
                            <p className='text-[--theme-text] text-[24px] font-bold'>{dnsSummary?.warn || 0}</p>
                        </div>
                        <div className='py-2 px-6 border-l-2 border-[#3b5ae7] bg-[#3b5be71f] rounded-lg'>
                            <h3 className='text-[--theme-text-label] text-[14px] font-medium'>Info</h3>
                            <p className='text-[--theme-text] text-[24px] font-bold'>{dnsSummary?.info || 0}</p>
                        </div>
                    </div>
                </div>
                <div className='dashboard-card p-6 col-span-5'>
                    <div className=" mt-5">
                        <div
                            className={cn(
                                "flex flex-row items-center justify-start [perspective:1000px] relative overflow-auto sm:overflow-visible no-visible-scrollbar max-w-full w-full",
                                "bg-transparent"
                            )}
                        >
                            {tabs.map((tab, idx) => (
                                <button
                                    key={tab.value}
                                    onClick={() => {
                                        moveSelectedTabToTop(idx);
                                    }}
                                    // onMouseEnter={() => setHovering(true)}
                                    // onMouseLeave={() => setHovering(false)}
                                    className={cn(
                                        "relative px-4 py-1 rounded-lg",
                                        "text-white bg-transparent"
                                    )}
                                    style={{
                                        transformStyle: "preserve-3d",
                                    }}
                                >
                                    {activeTab === tab.value && (
                                        <motion.div
                                            layoutId="clickedbutton"
                                            transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                                            className={cn(
                                                "absolute inset-0  rounded-lg ",
                                                "bg-[var(--theme-color)] text-[--theme-text]"
                                            )}
                                        />
                                    )}

                                    <span className={`relative block ${activeTab === tab.value ? "text-[#ffffff]" : "text-[--theme-text]"}`}>
                                        {tab.title}
                                    </span>
                                </button>
                            ))}
                        </div>
                        <div>
                            {activeTab === "overview" && (
                                <div className='mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4'>
                                    <DnsSecuritySectionsOverview sections={data?.sections || []} selectTab={setActiveTab} />

                                    <QuickFindings findings={data?.findings || []} selectTab={setActiveTab} />
                                </div>
                            )}
                            {activeTab === "findings" && (
                                <SecirityFindings
                                    findings={data?.findings || []}
                                />
                            )}
                            {activeTab === "all-checks" && (
                                <DnsChecks allChecks={data?.sections || []} />
                            )}
                            {activeTab === "summary" && (
                                <DnsSummary data={data || {}} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DnsSecurityAudit