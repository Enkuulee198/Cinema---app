"use client";
import { useState } from "react";

import { addDays, format } from "date-fns";

const today = new Date();

const dates = Array.from({ length: 7 }, (_, i) => addDays(today, i + 1));

export default function DateSelector() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [show, setShow] = useState(false);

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
        disabled={!show}
        className={`${show ? "opacity-100" : "opacity-50"} w-[73px] h-[48px]          rounded-[10px] border-[1px] border-black dark:border-[#E5E5E5] text-black dark:text-[#E7E5E4]  font-[Geist] mt-[20px] font-medium text-[14px] leading-[18px] flex justify-center items-center`}
      >
        10:00
      </button>
    </div>
  );
}
