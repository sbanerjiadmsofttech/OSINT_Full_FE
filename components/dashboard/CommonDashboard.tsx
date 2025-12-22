import Image from "next/image";
import React from "react";
import { AiOutlineQuestionCircle } from "react-icons/ai";
import { FaRegCircleCheck } from "react-icons/fa6";
import { IoMdArrowDropup } from "react-icons/io";
import Header from "./layout/Header";

const CommonDashboard = () => {
  return (
    <div className="content common-dashboard">
      <Header view="common" />

      <div className="flex-grow">
        <div className="w-[558px] h-[513px] absolute top-[-60px] left-[calc(50%-0px)] transform -translate-x-1/2">
          <Image
            src="/backgrounds/vector-1.png"
            alt="Scanning bg"
            fill
            className="object-cover"
          />
          <div className="w-full h-full flex flex-col items-center justify-center">
            <div className="w-[155px] h-[155px] bg-[#2570F2] rounded-full flex flex-col items-center justify-center">
              <p className="text-white text-3xl font-semibold">50%</p>
              <p className="text-white/50 text-sm font-medium">Scanned Data</p>
            </div>
          </div>
        </div>
        <div className="grading">
          <div className="flex items-center gap-5">
            <span className="letter">F</span>
            <p className="colors-progress">
              <span className=""></span>
              <span className=""></span>
              <span className=""></span>
              <span className=""></span>
              <span className=""></span>
              <span className="p-0 m-0 flex items-center justify-end col-span-5">
                <IoMdArrowDropup className="text-lg text-[#bebebe] mr-[4px]" />
              </span>
            </p>
          </div>
          <p className="text-[14px] font-normal text-[#A3A3A3] mt-2 flex items-center gap-3">
            Security Score <AiOutlineQuestionCircle className="text-lg" />
          </p>
        </div>
        {/* <div className=" absolute top-[800px] left-[calc(50%-25px)] transform -translate-x-1/2 bg-black/70 text-white p-3 rounded-lg flex items-center justify-center gap-2">
            <FaRegCircleCheck className="text-green-400 text-xl" />
            <p className="text-sm font-medium">Starting reconnaissance...</p>
          </div> */}
      </div>
    </div>
  );
};

export default CommonDashboard;
