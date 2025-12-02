import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaGlobe, FaLinkedin } from "react-icons/fa";
import { IoPersonCircleOutline } from "react-icons/io5";
import { FaBuildingUser } from "react-icons/fa6";

const ApoloData = ({
  apolloData = [],
  userType,
}: {
  apolloData: any[];
  userType: number;
}) => {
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
      <ul className="mt-4 flex flex-col gap-4 max-h-[400px] overflow-y-auto">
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
      </ul>
    </div>
  );
};

export default ApoloData;
