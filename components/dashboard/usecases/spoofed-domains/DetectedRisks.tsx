"use client";
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaExternalLinkAlt } from 'react-icons/fa';
import BrandRiskAndNewsPieChart from './BrandRiskAndNewsPieChart';

const DetectedRisks = ({ data, userType }: { data: any, userType: number }) => {
  const [filters, setFilters] = useState<string[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [level, setLevel] = useState<string>("All");

  useEffect(() => {
    if (data && data.length > 0) {
      const tags: string[] = [];
      data.forEach((risk: any) => {
        if (!tags.includes(risk.tag)) {
          tags.push(risk.tag);
        }
      });
      setFilters(tags);
      setSelectedFilter(tags[0] || null);
    }
  }, [data]);
  // console.log(filters);
  return (
    <>
      <div className="col-span-2 lg:col-span-1 bg-[--theme-card-bg] rounded-[16px] border border-[--table-border] p-3 px-4 min-h-[400px]">

        <BrandRiskAndNewsPieChart data={data || []} categories={filters} />
      </div>
      <div className="col-span-2 lg:col-span-1 bg-[--theme-card-bg] rounded-[16px] border border-[--table-border] p-3 px-4 min-h-[400px]">

        {/* <h3 className="text-[24px] font-medium text-[--theme-text-primary]">Detected Risks</h3> */}
        <div className="flex justify-end">
          <div className="flex flex-wrap gap-2 bg-[--theme-bg] rounded-[16px] border border-[--table-border] p-1 px-1">
            {filters.map((filter: string, index: number) => (
              <button key={index} className={`text-[10px] font-medium rounded-[16px] p-1 px-2 
              ${selectedFilter === filter ? "bg-[--theme-color] text-[#ffffff]" : "text-[--theme-text]"}`}
                onClick={() => setSelectedFilter(filter)}>
                {filter === "MASKED_DATA" ? "Premium Only" : filter}
              </button>
            ))}
          </div>

        </div>
        <ul className="p-0 list-none flex flex-col  bg-[--theme-bg]  rounded-[6px] my-2 max-h-[300px] overflow-y-auto scrollbar-thin">
          {data?.map((risk: any, index: number) => {
            if (selectedFilter && risk.tag !== selectedFilter) {
              return null;
            }
            // if (level && risk.level !== level) {
            //   return null;
            // }
            return <li key={index} className={`py-2 px-4 border-b border-[--table-border] last:border-b-0 ${risk?.title === "MASKED_DATA" ? "masked" : ""}`}>
              <div className="flex flex-col gap-1">
                <p className="text-[16px] font-normal text-[--theme-text]">{risk?.title}</p>
                <p className="text-[12px] font-normal text-[--theme-text-secondary]">{risk?.snippet}</p>
              </div>
              <div className='flex justify-between items-center'>
                <Link href={risk?.link} target="_blank"
                  className="text-[12px] font-normal text-[--theme-color] hover:underline flex items-center gap-1 mt-2">
                  <FaExternalLinkAlt className=" text-sm" /> Read More
                </Link>
                <span className={`text-[12px] font-normal  ${risk?.level === "CRITICAL" ? "text-[--critical]" : risk?.level === "WARNING" ? "text-[--high]" : risk?.level === "MEDIUM" ? "text-[--medium]" : "text-[--low]"}`}>
                  {risk?.level}
                </span>
              </div>


            </li>
          }

          )}
        </ul>
      </div>
    </>

  )
}

export default DetectedRisks