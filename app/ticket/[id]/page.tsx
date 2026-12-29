import React from "react";
import MovieHeader from "@/components/MovieHeader";
import GutalniUl from "@/components/gutalni-ul";
import { getMovieDetails } from "@/libs/tmdb";

type Props = {
  params: Promise<{ id: string }>;
  
};

export default async function TicketPage({ params }: Props) {
  const { id } = await params;
  const movie = await getMovieDetails(Number(id));

  if (!movie) return <div>Movie not found</div>;

  return (
    <div>
      <MovieHeader />
      <div className="flex flex-col items-center mt-[100px]">
        <p className="font-inter font-semibold text-[20px] leading-none tracking-normal">
          Booking confirmed
        </p>

        <div className="mt-[22px] w-[352px] h-[587px] bg-[#171717] rounded-[12px] overflow-hidden border-[1px] border-[#525252]">
          <div className="w-[352px] h-[36px] bg-[#E5E5E5]">
            <div className="flex justify-between  ml-[16px] pt-[9px] mr-[16px]">
              <div className="font-inter font-semibold text-[14px] leading-none text-[#171717] tracking-normal">
                ▣ Box Office
              </div>
              <div className="font-inter text-[#171717] font-normal text-[12px] leading-none tracking-normal">
                ADMIT 2
              </div>
            </div>
          </div>
          <div className="p-[16px] flex">
            <div
              className="w-[80px] h-[120px] rounded-[4px] bg-cover bg-center shrink-0"
              style={{
                backgroundImage: `url(https://image.tmdb.org/t/p/w500${movie.poster_path})`,
              }}
            ></div>
            <div className="ml-[16px] mt-[40px]">
              <div className="font-['Inter'] font-semibold text-[16px] leading-none tracking-[0]">
                {movie.title}
              </div>
              <div className="font-normal text-[14px] mt-[10px] leading-none tracking-[0]">
                {movie.release_date}
              </div>
            </div>
          </div>
          <div className="w-full h-[1px] bg-[#FFFFFF1A] mt-[16px]"></div>
          <div className="flex p-[16px] gap-[35px]">
            <div className="font-normal text-xs leading-none tracking-[0] text-[#A1A1A1]">
              Showtime
            </div>
            <div className="font-normal text-xs leading-none tracking-[0] text-[#A1A1A1]">
              Hall
            </div>
            <div className="font-normal text-xs leading-none tracking-[0] text-[#A1A1A1]">
              Seats
            </div>
          </div>
          <div className="flex ml-[16px] gap-[42px]">
            <div className="font-semibold text-[18px] leading-none tracking-[0] text-[#FAFAFA]">
              10:00
            </div>
            <div className="font-semibold text-[18px] leading-none tracking-[0] text-[#FAFAFA]">
              {movie.hall} A
            </div>
            <div className="flex gap-[6px]">
              <div className="w-[34px] h-[22px] rounded-[4px] border-[1px] flex justify-center items-center border-[#525252] font-normal text-[14px] leading-none tracking-[0]">
                D4
              </div>
              <div className="w-[34px] h-[22px] rounded-[4px] border-[1px] flex justify-center items-center border-[#525252] font-normal text-[14px] leading-none tracking-[0]">
                D5
              </div>
            </div>
          </div>
          <div className="w-[352px] h-[121px] bg-[#26262680] mt-[12px] pl-[16px] pt-[13px]  ">
            <div className="text-[#A1A1A1] font-normal text-xs leading-none tracking-[0]">
              Ticket holder
            </div>
            <div className="font-semibold text-base leading-none tracking-[0] text-[#FAFAFA] mt-[8px]">
              Sample Guest
            </div>
            <div className="text-[#A1A1A1] font-normal text-sm leading-none tracking-[0] mt-[8px] ">
              •••• ••••
            </div>
            <div className="font-semibold text-sm leading-none tracking-[0] text-[#FAFAFA] mt-[8px]">
              Total ₮ 40,000
            </div>
            <div className="font-normal text-xs leading-none tracking-[0] text-[#A1A1A1] mt-[8px]">
              SAMPLE_TICKET_PREVIEW1
            </div>
          </div>
          <div className="w-[164px] h-[164px] ml-[94px] mt-[10px] bg-white"></div>
          <div className="font-semibold text-xs leading-none tracking-[0] text-[#FAFAFA] mt-[8px] ml-[94px]">
            Scan at the entrance
          </div>
        </div>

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
