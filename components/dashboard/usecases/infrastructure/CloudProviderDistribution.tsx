import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell, TableFooter } from '@/components/ui/table'
import React from 'react'

const CloudProviderDistribution = ({ data, handleListDataClick }:
    { data: any, handleListDataClick: (data: any, title: string) => void }) => {
    return (<>
        <h2 className="dashboard-section-title mt-5">
            Hosting & Cloud Provider Distribution
        </h2>
        <p className="dashboard-section-description mb-2">
            Breakdown of organizations providing hosting and cloud
            infrastructure, highlighting the most utilized service providers
        </p>
        <Table className="dashboard-table" containerClassName="max-h-[400px] overflow-y-auto mt-4 scrollbar-thin">
            <TableHeader>
                <TableRow>
                    <TableHead>Provider</TableHead>
                    <TableHead>Count</TableHead>
                    <TableHead>Percentage</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((item: any, index: number) => (
                    <TableRow key={index}>
                        <TableCell className="text-[--theme-text] text-[14px] font-normal cursor-pointer hover:text-[--theme-color] hover:underline"
                            onClick={() => handleListDataClick(item.data, "Hosting Providers")}>
                            {item.provider}
                        </TableCell>
                        <TableCell>{item.count}</TableCell>
                        <TableCell>{item.percentage}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
            {/* <TableFooter>
                <TableRow>
                    <TableCell colSpan={1}>Total</TableCell>
                    <TableCell>{data.reduce((acc: number, item: any) => acc + item.count, 0)}</TableCell>
                    <TableCell>{data.reduce((acc: number, item: any) => acc + item.percentage, 0)}</TableCell>
                </TableRow>
            </TableFooter> */}
        </Table>

    </>

    )
}

export default CloudProviderDistribution