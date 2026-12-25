import React from "react";
import MovieHeader from "@/components/MovieHeader";
import GutalniUl from "@/components/gutalni-ul";

export default function TicketPage() {
  return (
    <div>
      <MovieHeader />
      <div className="flex flex-col items-center mt-[100px]">
        <p className="font-inter font-semibold text-[20px] leading-none tracking-normal">
          Booking confirmed
        </p>

        <div className="mt-[22px] w-[352px] h-[587px] bg-[#171717] rounded-[12px] border-[1px] border-[#525252]"></div>

        <p className="mt-[16px] font-inter font-semibold text-[14px] leading-none tracking-normal">
          Save your ticket before you leave.
        </p>

        <p className="mt-[5px] font-inter font-normal text-[14px] leading-none tracking-normal">
          Download it or take a screenshot with the QR code visible.
        </p>

        <div className="mt-[15px] gap-[8px] flex">
          <button className="w-[247px] h-[48px] text-[#171717] rounded-[7px] bg-[#E5E5E5]">
            ↓ Download ticket
          </button>

          <button className="w-[97px] h-[48px] bg-[#FFFFFF0B] border-[1px] border-[#525252] rounded-[7px]">
            Share
          </button>
        </div>
      </div>
      <GutalniUl />
    </div>
  );
}
 