"use client";
import React, { useEffect, useState } from 'react'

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
  console.log(filters);
  return (
    <div className="col-span-2 lg:col-span-1 bg-[--theme-card-bg] rounded-[16px] border border-[--table-border] p-3 px-4 min-h-[300px]">

      <h3 className="text-[24px] font-medium text-[--theme-text-primary]">Detected Risks</h3>
      <div className="flex justify-end">
        <div className="flex flex-wrap gap-2 bg-[--theme-bg] rounded-[16px] border border-[--table-border] p-1 px-1">
          {filters.map((filter: string) => (
            <button key={filter} className={`text-[10px] font-medium rounded-[16px] p-1 px-2 
              ${selectedFilter === filter ? "bg-[--theme-color] text-[--theme-text-primary]" : ""}`}
              onClick={() => setSelectedFilter(filter)}>
              {filter}
            </button>
          ))}
        </div>

      </div>
      <ul className="p-0 list-none flex flex-col  bg-[--theme-bg]  rounded-[6px] my-2 max-h-[200px] overflow-y-auto scrollbar-thin">
        {data?.map((risk: any) => {
          if (selectedFilter && risk.tag !== selectedFilter) {
            return null;
          }
          // if (level && risk.level !== level) {
          //   return null;
          // }
          return <li key={risk.id} className="flex justify-between items-start gap-2 py-2 px-4 border-b border-[--table-border] last:border-b-0">
            <span className="text-[14px] font-normal text-[--theme-text-secondary]">{risk?.source}</span>
            <span className="text-[12px] font-normal text-[--theme-text-secondary] bg-[--high-bg] rounded-[16px] border border-[--table-border] p-1 px-2">
              {typeof risk?.level === "string"
                ? risk.level.charAt(0).toUpperCase() + risk.level.slice(1).toLowerCase()
                : ""}
            </span>
          </li>
        }

        )}
      </ul>
    </div>
  )
}

export default DetectedRisks