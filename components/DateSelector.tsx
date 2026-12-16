"use client";
import { useState } from "react";
import { Seats } from "@/app/movie/[id]/Seats";
import { addDays, format } from "date-fns";
import { HALLS, HallId, hallIds } from "@/constants/hall";
import YourSelection from "./YourSelection";
import { Price } from "@/constants/seatPrice";

type DateSelectorProps = {
  hall: HallId;
  movie: Movie
};

const today = new Date();

const dates = Array.from({ length: 7 }, (_, i) => addDays(today, i + 1));

export default function DateSelector({ hall, movie }: DateSelectorProps) {
  
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [show, setShow] = useState(false);
  const [showSeats, setShowSeats] = useState(false);

  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const TotalPrice1 = selectedSeats.reduce((total, seat) => {
    const isVip = HALLS[hall].vipRows.includes(seat[0]);

    return total + (isVip ? Price.vipSeat : Price.normalSeat);
  }, 0);

  return (
    <div>
      <div className="gap-[8px] flex">
        {dates.map((date) => (
          <button
            onClick={() => {
              setShow(true);
              setSelectedDate(date);
            }}
            key={date.toISOString()}
          >
            <div
              className={`${selectedDate?.toISOString() === date.toISOString() ? "bg-yellow-500 border-yellow-500" : "border-[#525252]"} w-[96px] h-[64px] mt-[24px] rounded-[14px] border-[1px] flex flex-col justify-center items-center`}
            >
              <p className="font-[Geist] text-black dark:text-[#FAFAFA] font-bold text-[10px] leading-[13px] tracking-[0px]">
                {format(date, "EEE")}
              </p>
              <p className="font-[Geist] text-black dark:text-[#FAFAFA] font-bold text-[14px] leading-[18px] tracking-[0px]">
                {format(date, "MMM, d")}
              </p>
            </div>
          </button>
        ))}
      </div>
      <button
        onClick={() => setShowSeats(true)}
        disabled={!show}
        className={`${show ? "opacity-100" : "opacity-50"} w-[73px] h-[48px]          rounded-[10px] border-[1px] border-black dark:border-[#E5E5E5] text-black dark:text-[#E7E5E4]  font-[Geist] mt-[20px] font-medium text-[14px] leading-[18px] flex justify-center items-center hover:bg-amber-900 active:scale-90 transition-all duration-150`}
      >
        10:00
      </button>
      <div className="pl-[112px] pr-[112px] h-full w-full">
        <div className=" flex items-center justify-between ">
          <div className="flex items-center gap-[12px] mt-[48px]">
            <div className="font-[Geist] flex justify-center items-center font-bold text-[12px] leading-[16px] tracking-[0px] w-[32px] h-[32px] rounded-[50%] bg-[#E5E5E51A] text-black dark:text-[#FAFAFA]">
              02
            </div>
            <p className="font-[Geist] font-semibold text-[20px] leading-[26px] tracking-[0px] text-black dark:text-[#FAFAFA]">
              Find your favorite seat
            </p>
          </div>
          <div className="">Hall {hall}</div>
        </div>
        <div className="flex mt-[24px] justify-center items-center w-[884px] h-[507.5px] rounded-[18px] border-[1px] bg-[#171717] border-[#525252]">
          {showSeats && (
            <Seats
              hall={hall}
              selectedSeats={selectedSeats}
              setSelectedSeats={setSelectedSeats}
            />
          )}
        </div>

        <YourSelection
          totalPrice={TotalPrice1}
          seatCount={selectedSeats.length}
          selectedSeats={selectedSeats}
          selectedDate={selectedDate}
          hall={hall}
          movie={movie}
        />
      </div>
    </div>
  );
}
