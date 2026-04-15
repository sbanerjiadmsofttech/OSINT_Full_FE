import React from 'react'

const DomainSecurityVerdict = ({ data, userType }: { data: any, userType: number }) => {
    return (
        <div>
            <h2 className="dashboard-section-title mt-5">DNS Security Audit</h2>
            <p className="dashboard-section-description mb-2">
                OSINT Domain Analysis Report provides a comprehensive overview of the domain's security posture, including its DNS records, SSL/TLS configuration, and overall security risk.
            </p>
        </div>
    )
}

export default DomainSecurityVerdict