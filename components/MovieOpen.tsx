"use client";

import { GENRES } from "./Genres";
import { Calendar } from "lucide-react";
import { ArmchairIcon } from "lucide-react";
import { ArrowBigRightIcon } from "lucide-react";
import { Star } from "lucide-react";
import { useRouter } from "next/navigation";


const MovieOpen = ({ movie }: { movie: Movie }) => {
  const router = useRouter();
  console.log(movie);
  return (
    <div>
      <div
        className="w-full max-w-[1280px] h-[496px] bg-cover bg-center rounded-[40px]"
        style={{
          backgroundImage: `
                linear-gradient(90deg, #0A0A0A 0%, rgba(23,23,23,0.7) 50%, rgba(23,23,23,0) 100%),
                linear-gradient(180deg, rgba(10,10,10,0) 0%, rgba(10,10,10,0) 50%, rgba(10,10,10,0.95) 100%),
                url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})
              `,
        }}
      >
        <div className="bugd baigaa shoo pt-[120px] pl-[64px]">
          <div className="flex items-center gap-[8px]">
            <div className="w-[32px] h-[4px] bg-[#82181A] rounded-[4px]"></div>
            <p className="font-[Geist] font-semibold text-[12px]  text-[white] leading-[16px] tracking-[1.2px]">
              FEATURED SCREENING
            </p>
          </div>
          <div className="mt-[24px] font-[Geist] text-[white] font-black text-[72px] leading-[72px] tracking-[-3.6px]">
            {movie.title}
          </div>
          <div className="flex gap-[12px] mt-[20px] items-center">
            <Star className="text-[white]" />
            <div className="font-[Geist] font-bold text-[14px] leading-[18px] tracking-[0.8px] text-[#D4D4D8]">
              {movie.vote_average.toFixed(1)}
            </div>
            <div className="mini line w-[4px] h-[18px] bg-[#D4D4D8] rounded-[2px]"></div>
            <div className="font-[Geist] font-normal text-[14px] leading-[18px] tracking-normal text-[#D4D4D8]">
              {movie.genre_ids.map((id) => GENRES[id]).join(" ")}
            </div>
          </div>
          <div className="mt-[20px] font-[Geist] font-normal text-[16px] leading-[18px] tracking-normal text-[#D4D4D8]">
            {movie.overview}
          </div>
          <div className="buttons flex gap-[12px] mt-[32px]">
            <button
              onClick={() => router.push(`/movie/${movie.id}`)}
              className="w-[174px] h-[48px] rounded-[10px] border-[1px] bg-[#82181A] border-[#000000] flex  justify-center items-center gap-[8px]"
            >
              <ArmchairIcon className=" text-[white]" />
              <div className="font-[Geist] font-medium text-[14px] leading-[18px] tracking-normal text-[#FFFFFF]">
                Get tickets
              </div>
              <ArrowBigRightIcon className=" text-[white]" />
            </button>
            <button className="w-[136px] h-[48px] rounded-[10px] border-[1px] bg-[#FFFFFF0D] border-[#FFFFFF33] flex justify-center items-center gap-[6px]">
              <img src="/Images/calendar.png" alt="" />
              <div className="font-[Geist] font-medium text-[14px] leading-[18px] tracking-normal text-[#FFFFFF]">
                <Calendar /> Browse lineup
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieOpen;
