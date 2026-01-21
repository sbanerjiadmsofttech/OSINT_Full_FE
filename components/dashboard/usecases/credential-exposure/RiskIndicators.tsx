import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import React from 'react'

const RiskIndicators = ({ data }: { data: any[] }) => {
    return (
        <>
            <h2 className="dashboard-section-title mt-5">
                Risk Indicators
            </h2>
            <p className="dashboard-section-description mb-2">
                Potential indicators of ongoing threats
            </p>
            <Table className="w-full dashboard-table" containerClassName="max-h-[400px] overflow-y-auto mt-4 scrollbar-thin">
                <TableHeader>
                    <TableRow>
                        <TableHead>Indicator</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Risk Level</TableHead>
                        <TableHead>Trend</TableHead>
                        <TableHead>Impact</TableHead>
                        <TableHead>Affected Entities</TableHead>
                        <TableHead>Primary Driver</TableHead>
                        <TableHead>Recommended Focus</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((item: any, idx: number) => (
                        <TableRow key={item.id || item.indicator || idx}>
                            <TableCell>{item.indicator}</TableCell>
                            <TableCell>{item.value}</TableCell>
                            <TableCell>{item.riskLevel}</TableCell>
                            <TableCell>{item.trend}</TableCell>
                            <TableCell>{item.impact}</TableCell>
                            <TableCell>{item.affectedEntities}</TableCell>
                            <TableCell>{item.primaryDriver}</TableCell>
                            <TableCell>{item.recommendedFocus}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </>
    )
}

export default RiskIndicators