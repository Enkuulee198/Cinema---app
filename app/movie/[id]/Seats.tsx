
"use client";

import { HALLS } from "@/constants/hall";
import { HallId } from "@/constants/hall";

type BookingPanelProps = {
  hall: HallId;
};

export const Seats = (props: BookingPanelProps) => {
  const hall = HALLS[props.hall];

  return (
    <button className="flex flex-col gap-2">
      {Array.from({ length: hall.rows }, (_, rowIndex) => (
        <div key={rowIndex} className="flex gap-2">
          {Array.from({ length: hall.columns }, (_, colIndex) => (
            <button
              key={colIndex}
              className="w-8 h-8 border rounded"
            >
              {colIndex + 1}
            </button>
          ))}
        </div>
      ))}
    </button>
  );
};
 