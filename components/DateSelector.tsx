
"use client";

import { useState } from "react";
import { Seats } from "@/app/movie/[id]/Seats";
import { addDays, format } from "date-fns";
import { HALLS, HallId } from "@/constants/hall";
import YourSelection from "./YourSelection";
import { Price } from "@/constants/seatPrice";

type DateSelectorProps = {
  hall: HallId;
  movie: Movie;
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
    <div className="w-full">
      <div className="flex flex-wrap gap-2">
        {dates.map((date) => (
          <button
            onClick={() => {
              setShow(true);
              setSelectedDate(date);
            }}
            key={date.toISOString()}
            className={`flex-1 min-w-[75px] max-w-[96px] h-[64px] mt-6 rounded-[14px] border ${
              selectedDate?.toISOString() === date.toISOString()
                ? "bg-yellow-500 border-yellow-500"
                : "border-[#525252]"
            }`}
          >
            <p className="font-[Geist] text-black dark:text-[#FAFAFA] font-bold text-[10px]">
              {format(date, "EEE")}
            </p>
            <p className="font-[Geist] text-black dark:text-[#FAFAFA] font-bold text-sm">
              {format(date, "MMM, d")}
            </p>
          </button>
        ))}
      </div>

      <button
        onClick={() => setShowSeats(true)}
        disabled={!show}
        className={`w-[73px] h-[48px] mt-5 rounded-[10px] border border-black dark:border-[#E5E5E5] text-black dark:text-[#E7E5E4] font-[Geist] font-medium text-sm flex justify-center items-center hover:bg-amber-900 active:scale-90 transition-all duration-150 ${
          show ? "opacity-100" : "opacity-50"
        }`}
      >
        10:00
      </button>

      <div className="w-full mt-10">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="font-[Geist] flex justify-center items-center font-bold text-xs w-8 h-8 shrink-0 rounded-full bg-[#E5E5E51A] text-black dark:text-[#FAFAFA]">
              02
            </div>
            <p className="font-[Geist] font-semibold text-base sm:text-xl text-black dark:text-[#FAFAFA]">
              Find your favorite seat
            </p>
          </div>

          <div className="text-black dark:text-white">
            Hall {hall}
          </div>
        </div>

        <div className="flex flex-col xl:flex-row gap-6 xl:gap-[40px] mt-6 items-start">
          <div className="w-full min-w-0 flex-1 min-h-[300px] sm:min-h-[400px] xl:min-h-[507.5px] rounded-[18px] border bg-[#171717] border-[#525252] flex justify-center items-center overflow-auto">
            {showSeats && (
              <Seats
                hall={hall}
                selectedSeats={selectedSeats}
                setSelectedSeats={setSelectedSeats}
              />
            )}
          </div>

          <div className="w-full xl:w-[320px] xl:shrink-0">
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
      </div>
    </div>
  );
}
