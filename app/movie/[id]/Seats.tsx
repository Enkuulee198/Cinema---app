"use client";

import { HALLS, HallId, Hall } from "@/constants/hall";
import { useState } from "react";

type BookingPanelProps = {
  hall: HallId;
  setSeatCount: (count: number) => void;
};

export const Seats = (props: BookingPanelProps) => {
  const Hall = HALLS[props.hall] as Hall;
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  return (
    <div className="flex flex-col gap-[8px] items-center">
      {/* {haraalidssen screen} */}
      <div className="w-full flex flex-col items-center mb-[55px]">
        <div className="relative w-[82%] max-w-[850px]">
          <div
            className="absolute -top-[25px] left-[5%] right-[5%] h-[65px]
      bg-white/[0.08] blur-[28px] animate-pulse"
          />
          <div
            className="
        relative h-[13px] w-full
        rounded-[50%]
        bg-gradient-to-b from-white via-[#D4D4D4] to-[#737373]
        shadow-[0_0_10px_rgba(255,255,255,0.6),0_0_30px_rgba(255,255,255,0.3)]
        [clip-path:polygon(0_0,100%_0,97%_65%,75%_100%,50%_78%,25%_100%,3%_65%)]"
          />
          <div className="absolute -top-[5px] left-0 w-[30px] h-[18px] rounded-full bg-white/50 blur-md" />
          <div className="absolute -top-[5px] right-0 w-[30px] h-[18px] rounded-full bg-white/50 blur-md" />
          <div
            className="absolute top-[5px] left-[8%] right-[8%] h-[55px]
      bg-gradient-to-b from-white/20 via-white/[0.05] to-transparent
      blur-[15px] animate-pulse"
          />
        </div>
        <span className="mt-[18px] text-[9px] tracking-[6px] text-neutral-500">
          SCREEN
        </span>
      </div>

      {Array.from({ length: Hall.rows }, (_, index) => {
        const rowLabel = String.fromCharCode(65 + index);

        return (
          <div key={`row-${index}`} className="flex items-center gap-[10px]">
            <span className="w-[16px] text-center text-xs text-white">
              {rowLabel}
            </span>

            <div className="flex gap-[8px]">
              {Array.from({ length: Hall.columns }, (_, columnIndex) => {
                const seatId = rowLabel + (columnIndex + 1);
                const isRemoved = Hall.removed.includes(seatId);
                const isSelected = selectedSeats.includes(seatId);
                if (isRemoved) return null;

                return (
                  <button
                    onClick={() => {
                      let updatedSeats;

                      if (isSelected) {
                        updatedSeats = selectedSeats.filter(
                          (seat) => seat !== seatId,
                        );
                      } else if (selectedSeats.length < 10) {
                        updatedSeats = [...selectedSeats, seatId];
                      } else {
                        return;
                      }

                      setSelectedSeats(updatedSeats);
                      props.setSeatCount(updatedSeats.length);
                    }}
                    key={seatId}
                    className={`w-[32px] h-[28px] shrink-0 rounded-t-[10px] rounded-b-[5px] border border-[#737373]
                    ${isSelected ? "bg-yellow-500 text-black" : "bg-[#404040] text-white"}
                    hover:bg-yellow-500 hover:text-black transition-all duration-150
                    ${Hall.aislesAfter.includes(columnIndex + 1) ? "mr-[24px]" : ""}`}
                  >
                    {seatId.slice(1)}
                  </button>
                );
              })}
            </div>
            <span className="w-[16px] text-center text-xs text-white">
              {rowLabel}
            </span>
          </div>
        );
      })}
    </div>
  );
};
