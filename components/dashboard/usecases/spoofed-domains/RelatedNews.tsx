"use client";
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { FaExternalLinkAlt } from 'react-icons/fa';

const RelatedNews = ({ data, userType }: { data: any, userType: number }) => {



    return (
        <div className="col-span-1 bg-[--theme-card-bg] rounded-[16px] border border-[--table-border] p-3 px-4 min-h-[300px]">

            <h3 className="text-[24px] font-medium text-[--theme-text-primary]">Related News</h3>

            <ul className="p-0 list-none flex flex-col  bg-[--theme-bg]  rounded-[6px] my-2 max-h-[300px] overflow-y-auto scrollbar-thin">
                {data?.map((news: any) => {

                    return <li key={news.id} className=" py-2 px-4 border-b border-[--table-border] last:border-b-0">
                        <div className="flex flex-col gap-1">
                            <p className="text-[16px] font-normal text-[--theme-text-primary]">{news?.title}</p>
                            <p className="text-[12px] font-normal text-[--theme-text-secondary]">{news?.snippet}</p>
                        </div>
                        <Link href={news?.link} target="_blank"
                            className="text-[12px] font-normal text-[--theme-color] hover:underline flex items-center gap-1 mt-2">
                            <FaExternalLinkAlt className=" text-sm" /> Read More
                        </Link>

                    </li>
                }

                )}
            </ul>
        </div>
    )
}

export default RelatedNews