"use client";

const MovieCard = ({ movie }: { movie: Movie }) => {
  return (
    <div>
      <div className="relative w-[227.19px] h-[445.3px] rounded-[14px] border overflow-hidden border-[#525252] o mt-[32px]">
        <div
          className=" bg-cover bg-center w-[227.2px] h-[340.8px]"
          style={{
            backgroundImage: "url('/Movie-Images/heartof.webp')",
          }}
        />
        <div className="absolute top-1 mt-[15.5px] ml-[12px] text-[#FFFFFF] font-[Geist] font-medium text-[12.8px] leading-[17px] tracking-normal flex justify-center items-center w-[63px] h-[28px] border-[1px] bg-[#00000099] rounded-[14px] border-[#FFFFFF33]">
          HALL B
        </div>
        <div className="absolute bottom-[116.5px] left-[12px] flex justify-center items-center gap-[4px] w-[47.02px] h-[24px] rounded-[8px] bg-[#00000080]">
          <div className="star w-[12.5px] h-[12.5px] bg-[#D4D4D8]"></div>
          <div className="font-[Geist] font-bold text-[14px] leading-[18px] tracking-[0.8px]  text-[#D4D4D8]">
            7.9
          </div>
        </div>
        <div className="pl-[12px]">
          <p className="mt-[16px] font-[Geist] text-[#FAFAFA] font-semibold text-[16px] leading-[21px] tracking-[0px]">
            Heart of the Beast
          </p>
          <p className="mt-[6px] font-[Geist] text-[#A1A1A1] font-normal text-[12px] leading-[16px] tracking-[0px]">
            Adventure · Thriller
          </p>
          <div className="time flex mt-[12px]">
            <div className="logo"></div>
            <p className="font-[Geist] text-[#A1A1A1] font-normal text-[12px] leading-[16px] tracking-[0px]">
              Daily · 10:00
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
