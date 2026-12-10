
"use client";

import { HALLS } from "@/constants/hall";
import { HallId } from "@/constants/hall";
import { useState } from "react";

type BookingPanelProps = {
  hall: HallId;
};

export const Seats = (props: BookingPanelProps) => {
  const hall = HALLS[props.hall];
  const [selectedSeat, setSelectedSeat] = useState<string[]>([]);

  const toggleSeat = (seat: string) => {
    setSelectedSeat((prev) => {
      if (prev.includes(seat)) {
        return prev.filter((item) => item !== seat);
      }

      if (prev.length >= 8) return prev;

      return [...prev, seat];
    });
  };

  return (
    <div className="flex flex-col gap-2">
      {Array.from({ length: hall.rows }, (_, rowIndex) => (
        <div key={rowIndex} className="flex gap-2">
          {Array.from({ length: hall.columns }, (_, colIndex) => {
            const seat = `${rowIndex}-${colIndex}`;

            return (
              <button
                key={colIndex}
                onClick={() => toggleSeat(seat)}
                className={`w-8 h-8 border rounded ${
                  selectedSeat.includes(seat)
                    ? "bg-yellow-500 border-yellow-500"
                    : ""
                }`}
              >
                {colIndex + 1}
              </button>
            );
          })}
        </div>
      ))}

      {/* <p>Сонгосон суудал: {selectedSeat.length} / 8</p> */}
    </div>
  );
};
