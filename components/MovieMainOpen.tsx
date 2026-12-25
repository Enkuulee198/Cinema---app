
"use client";

import { GENRES } from "./Genres";
import { Star } from "lucide-react";

const MovieMainOpen = ({ movie }: { movie: Movie }) => {
  return (
    <div
      className="relative w-full min-h-[496px] rounded-[24px] md:rounded-[32px] lg:rounded-[40px] overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `
          linear-gradient(90deg, #0A0A0A 0%, rgba(23,23,23,0.7) 50%, rgba(23,23,23,0) 100%),
          linear-gradient(180deg, rgba(10,10,10,0) 0%, rgba(10,10,10,0.3) 50%, rgba(10,10,10,0.95) 100%),
          url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})
        `,
      }}
    >
      <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-16 px-5 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12 lg:px-[112px] lg:py-[68px]">
        <div className="relative shrink-0 w-[120px] sm:w-[150px] md:w-[160px] lg:w-[176px]">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full aspect-[2/3] object-cover rounded-xl shadow-xl"
          />
        </div>

        <div className="flex-1 min-w-0 text-white">
          <div className="inline-flex items-center justify-center w-[63px] h-[28px] border border-[#FFFFFF33] bg-[#00000099] rounded-[14px] font-[Geist] font-medium text-[12.8px]">
            HALL {movie.hall}
          </div>

          <h1 className="mt-5 md:mt-6 font-[Geist] font-black text-3xl sm:text-4xl md:text-5xl lg:text-[72px] leading-tight tracking-[-0.04em] break-words">
            {movie.title}
          </h1>

          <div className="flex flex-wrap gap-2 sm:gap-3 mt-4 md:mt-5 items-center">
            <Star className="w-5 h-5" />
            <span className="font-[Geist] font-bold text-sm text-[#D4D4D8]">
              {movie.vote_average.toFixed(1)}
            </span>
            <div className="w-[4px] h-[18px] bg-[#D4D4D8] rounded-full" />
            <span className="font-[Geist] text-sm text-[#D4D4D8]">
              {movie.genre_ids.map((id) => GENRES[id]).join(" / ")}
            </span>
          </div>

          <p className="mt-5 font-[Geist] text-sm sm:text-base leading-6 text-[#D4D4D8] max-w-[750px]">
            {movie.overview}
          </p>

          <p className="mt-5 font-[Geist] text-sm sm:text-base leading-6 text-[#D4D4D8]">
            <span className="font-bold text-white">Starring </span>
            {movie.cast}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieMainOpen;
