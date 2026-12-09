import { Sliders } from "lucide-react";

type MovieHallsProps = {
  setSelectedHall: (value: string) => void;
  selectedHall: string;
};

const MovieHalls = ({ setSelectedHall, selectedHall }: MovieHallsProps) => {
  return (
    <div>
      <div className="List flex gap-[8px] mt-[32px]">
        <Sliders />
        <button
          onClick={() => setSelectedHall("All")}
          className={`${selectedHall === "All" ? "bg-amber-500 text-black" : "bg-gray-100 text-black bg-gray-100 text-black dark:bg-[#FFFFFF0B] dark:text-white"} font-[Geist] font-medium text-[12.8px] leading-[17px] tracking-normal flex justify-center items-center w-[60px] h-[28px] border-[1px] rounded-[14px] border-[#525252]`}
        >
          All halls
        </button>
        <button
          onClick={() => setSelectedHall("A")}
          className={`${selectedHall === "A" ? "bg-amber-500 text-black" : "bg-gray-100 text-black dark:bg-[#FFFFFF0B] dark:text-white"} font-[Geist] font-medium text-[12.8px] leading-[17px] tracking-normal flex justify-center items-center w-[60px] h-[28px] border-[1px] rounded-[14px] border-[#525252]`}
        >
          Hall A
        </button>
        <button
          onClick={() => setSelectedHall("B")}
          className={`${selectedHall === "B" ? "bg-amber-500 text-black" : "bg-gray-100 text-black dark:bg-[#FFFFFF0B] dark:text-white"} font-[Geist] font-medium text-[12.8px] leading-[17px] tracking-normal flex justify-center items-center w-[60px] h-[28px] border-[1px] rounded-[14px] border-[#525252]`}
        >
          Hall B
        </button>
        <button
          onClick={() => setSelectedHall("C")}
          className={`${selectedHall === "C" ? "bg-amber-500 text-black" : "bg-gray-100 text-black dark:bg-[#FFFFFF0B] dark:text-white"} font-[Geist] font-medium text-[12.8px] leading-[17px] tracking-normal flex justify-center items-center w-[60px] h-[28px] border-[1px] rounded-[14px] border-[#525252]`}
        >
          Hall C
        </button>
        <button
          onClick={() => setSelectedHall("D")}
          className={`${selectedHall === "D" ? "bg-amber-500 text-black" : "bg-gray-100 text-black dark:bg-[#FFFFFF0B] dark:text-white"} font-[Geist] font-medium text-[12.8px] leading-[17px] tracking-normal flex justify-center items-center w-[60px] h-[28px] border-[1px] rounded-[14px] border-[#525252]`}
        >
          Hall D
        </button>
        <button
          onClick={() => setSelectedHall("E")}
          className={`${selectedHall === "E" ? "bg-amber-500 text-black" : "bg-gray-100 text-black dark:bg-[#FFFFFF0B] dark:text-white"} font-[Geist] font-medium text-[12.8px] leading-[17px] tracking-normal flex justify-center items-center w-[60px] h-[28px] border-[1px] rounded-[14px] border-[#525252]`}
        >
          Hall E
        </button>
      </div>
    </div>
  );
};

export default MovieHalls;
