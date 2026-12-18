
"use client";

import { HALLS, HallId, Hall } from "@/constants/hall";
import { getPickedSeats } from "@/libs/cloud-storage";
import { useEffect, useState } from "react";

type BookingPanelProps = {
  hall: HallId;
  selectedSeats: string[];
  setSelectedSeats: (seats: string[]) => void;
};

export const Seats = (props: BookingPanelProps) => {
  const Hall = HALLS[props.hall] as Hall;

  const [bookedSeats, setBookedSeats] = useState<string[]>([]);

  useEffect(() => {
    const loadSeats = async () => {
      const seats = await getPickedSeats();
      setBookedSeats(seats);
    };

    loadSeats();
  }, []);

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
        const isVip = Hall.vipRows.includes(rowLabel);

        return (
          <div key={`row-${index}`} className="flex items-center gap-[10px]">
            <div className="flex items-center gap-[6px] w-[55px] justify-end">
              {isVip && (
                <span className="text-[18px] font-bold text-[#DAA520]">
                  VIP
                </span>
              )}
              <span className="text-xs text-white">{rowLabel}</span>
            </div>

            <div className="flex gap-[8px]">
              {Array.from({ length: Hall.columns }, (_, columnIndex) => {
                const seatId = rowLabel + (columnIndex + 1);
                const isRemoved = Hall.removed.includes(seatId);
                const isSelected = props.selectedSeats.includes(seatId);
                const isBooked = bookedSeats.includes(seatId);

                if (isRemoved) return null;

                return (
                  <button
                    disabled={isBooked}
                    onClick={() => {
                      let updatedSeats;

                      if (isSelected) {
                        updatedSeats = props.selectedSeats.filter(
                          (seat) => seat !== seatId,
                        );
                      } else if (props.selectedSeats.length < 8) {
                        updatedSeats = [...props.selectedSeats, seatId];
                      } else {
                        return;
                      }

                      props.setSelectedSeats(updatedSeats);
                    }}
                    key={seatId}
                    className={`w-[32px] h-[28px] shrink-0 rounded-t-[10px] rounded-b-[5px] border border-[#737373]
                    ${
                      isBooked
                        ? "bg-neutral-700 text-neutral-500 border-neutral-600 opacity-40 cursor-not-allowed"
                        : isSelected
                          ? "bg-white text-black border-white"
                          : isVip
                            ? "bg-[#B8860B] text-white border-[#DAA520]"
                            : "bg-[#404040] text-white"
                    }
                    ${isBooked ? "" : "hover:scale-110 active:scale-95"}
                    transition-all duration-200
                    ${Hall.aislesAfter.includes(columnIndex + 1) ? "mr-[24px]" : ""}`}
                  >
                    {seatId.slice(1)}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-[6px] w-[55px]">
              <span className="text-xs text-white">{rowLabel}</span>
              {isVip && (
                <span className="text-[18px] font-bold text-[#DAA520]">
                  VIP
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
