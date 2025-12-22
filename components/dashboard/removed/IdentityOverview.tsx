"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { FaGlobe, FaLinkedin } from "react-icons/fa";
import { IoPersonCircleOutline } from "react-icons/io5";
import { FaBuildingUser } from "react-icons/fa6";

const IdentityOverview = ({
  apolloData = [],
  userType,
}: {
  apolloData: any[];
  userType: number;
}) => {
  const [selectedItemIndex, setSelectedItemIndex] = useState<number>(0);
  // if (userType === 0) {
  //   apolloData = apolloData.filter((item: any) => item.name !== "MASKED_DATA");
  // }
  return (
    <div className="p-[24px]">
      <h2 className="text-[24px] font-semibold text-[#fff]">
        Identity Overview
      </h2>
      <p className="text-[16px] font-normal text-[#A8A8A8] mt-2">
        Core identification and role information extracted from OSINT sources.
      </p>
      {/* <ul className="mt-4 flex flex-col gap-4 max-h-[400px] overflow-y-auto">
        {apolloData?.map((item: any, index: number) => (
          <li
            key={index}
            className={`flex flex-col gap-1 border-b border-[#2B2B2B] pb-2 ${
              item?.name === "MASKED_DATA" ? "masked" : ""
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="flex flex-col ">
                <div className="flex">
                  <div className="p-2 h-full ">
                    {item?.photo_url ? (
                      <img
                        width={32}
                        height={32}
                        src={item?.photo_url}
                        srcSet={item._imgFailed ? "" : undefined}
                        alt=""
                        className="rounded-lg"
                        onError={(e) => {
                          (e.target as HTMLImageElement).onerror = null; // Prevents infinite callback loop
                          (e.target as HTMLImageElement).src =
                            "/icon/person-circle.svg";
                          // Mark on the item to prevent blinking & ensure srcSet remains ""
                          item._imgFailed = true;
                          (e.target as HTMLImageElement).srcset = "";
                        }}
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      <IoPersonCircleOutline className="w-[32px] h-[32px] text-[#A8A8A8]" />
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <p className="flex items-center gap-2 mt-1">
                        <span className="text-[14px] font-semibold text-[#fff]">
                          {item?.name}{" "}
                        </span>
                        <span className="text-[12px] font-normal text-[#5991e4]">
                          ({item?.email})
                        </span>
                      </p>
                    </div>
                    <p className="text-[12px] font-normal italic text-[#ffffffa9]">
                      {item?.title}
                    </p>
                  </div>
                </div>
                <p className="text-[12px] font-normal text-[#dfdfdf] mt-1 break-words text-wrap">
                  {item?.headline}
                </p>
                <p className="text-[12px] font-normal text-[#A8A8A8]">
                  Location:{" "}
                  {item?.formatted_address || `${item?.city}, ${item?.country}`}
                </p>
              </div>

              <div className="flex flex-col ">
                <div>
                  <label
                    htmlFor=""
                    className="text-[10px] font-normal text-[#A8A8A8]"
                  >
                    Profile
                  </label>
                  <Link
                    href={item?.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 "
                  >
                    <FaLinkedin className="w-[14px] h-[14px] text-[#5991e4]" />
                    <span className="text-[12px] font-normal text-[#5991e4] hover:underline">
                      LinkedIn
                    </span>
                  </Link>
                </div>
                {item?.organization?.name && (
                  <div>
                    <label
                      htmlFor=""
                      className="text-[10px] font-normal text-[#A8A8A8]"
                    >
                      Organization
                    </label>
                    <Link
                      href={
                        item?.organization?.website_url ||
                        "https://www.google.com/search?q=" +
                          item?.organization?.name
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 "
                    >
                      <FaBuildingUser className="w-[14px] h-[14px] text-[#41af81]" />
                      <span className="text-[12px] font-normal text-[#41af81] hover:underline">
                        {item?.organization?.name}
                      </span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul> */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 p-2 bg-[#47474734] rounded-lg mt-4">
        <div className="col-span-1 flex flex-col gap-2 bg-[#141414] p-2 rounded-md overflow-y-auto max-h-[360px]">
          {apolloData.map((item: any, index: number) => (
            <div
              className={`flex items-center gap-2 px-2 py-2 pb-3 rounded-sm  cursor-pointer ${
                selectedItemIndex === index
                  ? "bg-[#365aa8]"
                  : "hover:bg-[#2b2b2b]"
              }`}
              key={index}
              onClick={() => setSelectedItemIndex(index)}
            >
              {item?.photo_url || item?.socials?.photo ? (
                <img
                  width={32}
                  height={32}
                  src={item?.photo_url}
                  srcSet={item._imgFailed ? "" : undefined}
                  alt=""
                  className="rounded-lg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).onerror = null; // Prevents infinite callback loop
                    (e.target as HTMLImageElement).src =
                      "/icon/person-circle.svg";
                    // Mark on the item to prevent blinking & ensure srcSet remains ""
                    item._imgFailed = true;
                    (e.target as HTMLImageElement).srcset = "";
                  }}
                  style={{ objectFit: "cover" }}
                />
              ) : (
                <IoPersonCircleOutline className="w-[32px] h-[32px] text-[#A8A8A8]" />
              )}
              <div>
                <p className="text-[13px] font-semibold text-[#fff]">
                  {item?.name}
                </p>
                <p className="text-[10px] font-normal text-[#dfdfdf]">
                  {item?.email}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="col-span-2 p-3 bg-[#141414] rounded-md">
          <div className="px-2 border-b border-[#2b2b2b] pb-3">
            <div className="flex items-end  gap-2">
              <h2 className="text-[18px] font-normal text-[#fff]">
                {apolloData[selectedItemIndex]?.name}
              </h2>
              <span>·</span>
              <span className="text-[12px] italic mb-[2px] font-normal text-[#dfdfdf]">
                ({apolloData[selectedItemIndex]?.email})
              </span>
            </div>
            <p className="text-[12px] font-normal text-[#dfdfdfd5] mt-1 break-words text-wrap">
              {apolloData[selectedItemIndex]?.headline || "Not Found"}
            </p>
          </div>
          <div className="p-2 grid grid-cols-2 lg:grid-cols-3 gap-2">
            <div className="flex flex-col gap-1 p-2 py-3">
              <label className="text-[12px] font-normal text-[#A8A8A8]">
                title
              </label>
              <p className="text-[14px] font-normal text-[#dfdfdf]">
                {apolloData[selectedItemIndex]?.title || "Not Found"}
              </p>
            </div>
            <div className="flex flex-col gap-1 p-2 py-3">
              <label className="text-[12px] font-normal text-[#A8A8A8]">
                Location
              </label>
              <p className="text-[14px] font-normal text-[#dfdfdf]">
                {apolloData[selectedItemIndex]?.formatted_address ||
                  `${apolloData[selectedItemIndex]?.city}, ${apolloData[selectedItemIndex]?.country}`}
              </p>
            </div>
            <div className="flex flex-col gap-1 p-2 py-3">
              <label
                htmlFor=""
                className="text-[10px] font-normal text-[#A8A8A8]"
              >
                Profile
              </label>
              <Link
                href={
                  apolloData[selectedItemIndex]?.linkedin_url || "Not Found"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 "
              >
                <FaLinkedin className="w-[14px] h-[14px] text-[#5991e4]" />
                <span className="text-[12px] font-normal text-[#5991e4] hover:underline">
                  LinkedIn
                </span>
              </Link>
            </div>
            <div className="flex flex-col gap-1 p-2 py-3">
              <label
                htmlFor=""
                className="text-[10px] font-normal text-[#A8A8A8]"
              >
                Organization
              </label>
              <Link
                href={
                  apolloData[selectedItemIndex]?.organization?.website_url ||
                  "https://www.google.com/search?q=" +
                    apolloData[selectedItemIndex]?.organization?.name
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 "
              >
                <FaBuildingUser className="w-[14px] h-[14px] text-[#41af81]" />
                <span className="text-[12px] font-normal text-[#41af81] hover:underline">
                  {apolloData[selectedItemIndex]?.organization?.name ||
                    "Not Found"}
                </span>
              </Link>
            </div>

            <div className="flex flex-col gap-1 p-2 py-3">
              <label className="text-[12px] font-normal text-[#A8A8A8]">
                Organization Phone
              </label>
              <p className="text-[14px] font-normal text-[#dfdfdf]">
                {apolloData[selectedItemIndex]?.organization?.phone ||
                  "Not Found"}
              </p>
            </div>
            <div className="flex flex-col gap-1 p-2 py-3">
              <label className="text-[12px] font-normal text-[#A8A8A8]">
                Personal Emails
              </label>
              <p className="text-[14px] font-normal text-[#dfdfdf]">
                {apolloData[selectedItemIndex]?.personal_emails?.join(", ") ||
                  "Not Found"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdentityOverview;
