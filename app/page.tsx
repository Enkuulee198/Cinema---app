import { requestMoviesData } from "@/libs/tmdb";
import ThemeToggle from "@/components/ThemeToggle";
import { getNowPlayingMovies } from "@/libs/tmdb";
import React from "react";
import MovieCard from "@/components/MovieCard";
 import { MovieList } from "@/components/MovieList";

export default async function HomePage() {
  const movies = await getNowPlayingMovies();

  console.log(movies);

  return (
    <div>
      <div className="w-full min-h-screen flex flex-col items-center">
        <div className="w-full max-w-[1440px] min-h-screen ">
          <header>
            <div className="w-full h-[65px]  flex justify-between items-center">
              <button className="header-1 flex gap-[10px]">
                <div className="logo">
                  <img src="/Images/RedLogo.png" alt="Logo" />
                </div>
                <div className="text-black dark:text-[#FAFAFA]  font-[Geist] font-black text-[24px] leading-[31px] tracking-[-0.6px]">
                  Box
                </div>
                <div className="text-black dark:text-[#FAFAFA]  font-[Geist] font-black text-[24px] leading-[31px] tracking-[-0.6px]">
                  Office
                </div>
              </button>
              <div className="header-2 flex justify-center items-center">
                <div className="text-black dark:text-[#FAFAFA] font-[Geist] font-normal text-[14px] leading-[18px] tracking-normal mr-[20px]">
                  Now showing
                </div>
                <button className="eye w-[32px] h-[32px]">
                  <img src="/Images/Scan.png" alt="Scan" />
                </button>
                <ThemeToggle />
              </div>
            </div>
            <div className="w-[full] h-[1px] bg-[#525252] mt-[28px]"></div>
          </header>

          <main className="w-full flex flex-col justify-center mt-[20px]">
            <div
              className="w-full w-max-[1280px]  h-[496px] bg-cover  bg-center rounded-[40px]"
              style={{
                backgroundImage: "url('/Wide-Images/HOTB.png')",
              }}
            >
              <div className="bugd baigaa shoo pt-[120px] pl-[64px]">
                <div className="flex items-center gap-[8px]">
                  <div className="w-[32px] h-[4px] bg-[#82181A] rounded-[4px]"></div>
                  <p className="font-[Geist] font-semibold text-[12px] leading-[16px] tracking-[1.2px]">
                    FEATURED SCREENING
                  </p>
                </div>
                <div className="mt-[24px] font-[Geist] font-black text-[72px] leading-[72px] tracking-[-3.6px]">
                  Heart of the Beast
                </div>
                <div className="flex gap-[12px] mt-[20px] items-center">
                  <div className="star w-[12.5px] h-[12.5px] bg-[#D4D4D8]"></div>
                  <div className="font-[Geist] font-bold text-[14px] leading-[18px] tracking-[0.8px] text-[#D4D4D8]">
                    7.9
                  </div>
                  <div className="mini line w-[4px] h-[18px] bg-[#D4D4D8] rounded-[2px]"></div>
                  <div className="font-[Geist] font-normal text-[14px] leading-[18px] tracking-normal text-[#D4D4D8]">
                    Adventure · Thriller
                  </div>
                </div>
                <div className="mt-[20px] font-[Geist] font-normal text-[16px] leading-[18px] tracking-normal text-[#D4D4D8]">
                  After a harrowing plane crash, Special Forces officer James
                  Belmont and his combat dog, Odin, find
                  <br />
                  themselves stranded deep in the Alaskan wilderness. Together,
                  they are forced into a brutal fight for
                  <br /> survival against the elements.
                </div>
                <div className="buttons flex gap-[12px] mt-[32px]">
                  <button className="w-[174px] h-[48px] rounded-[10px] border-[1px] bg-[#82181A] border-[#000000] flex  justify-center items-center gap-[8px]">
                    <img src="/Images/armchair.png" alt="chair" />
                    <div className="font-[Geist] font-medium text-[14px] leading-[18px] tracking-normal text-[#FFFFFF]">
                      Get tickets
                    </div>
                    <img src="/Images/arrow-right.png" alt="arrow" />
                  </button>
                  <button className="w-[136px] h-[48px] rounded-[10px] border-[1px] bg-[#FFFFFF0D] border-[#FFFFFF33] flex justify-center items-center gap-[6px]">
                    <img src="/Images/calendar.png" alt="" />
                    <div className="font-[Geist] font-medium text-[14px] leading-[18px] tracking-normal text-[#FFFFFF]">
                      Browse lineup
                    </div>
                  </button>
                </div>
              </div>
            </div>
            <div className="search  flex justify-between ml-[32px] mr-[32px] pt-[46px]">
              <div className="flex gap-[11px]">
                <div className="font-[Geist] font-bold text-[30px] leading-[39px] tracking-[-0.75px] text-[#FAFAFA]">
                  Now showing
                </div>
                <div className="font-[Geist] font-normal text-[14px] leading-[18px] tracking-[-0.75px] mt-[20px]">
                  20 movies
                </div>
              </div>
              <div className="w-[288px] bg-[#FFFFFF0B] h-[44px] border-[1px] border-[#525252] rounded-[22px] flex justify-center items-center gap-[10px]">
                <img src="/Images/search.png" alt="search" />
                <p className="font-[Geist] font-normal text-[14px] leading-[18.2px] tracking-normal">
                  Find your next movie…
                </p>
              </div>
            </div>
            <div className="List flex gap-[8px] mt-[32px]">
              <img src="/Images/sliders.png" alt="sliders" />
              <div className="font-[Geist] font-medium text-[12.8px] leading-[17px] tracking-normal flex justify-center items-center w-[60px] h-[28px] border-[1px] bg-[#FFFFFF0B] rounded-[14px] border-[#525252]">
                All halls
              </div>
              <div className="font-[Geist] font-medium text-[12.8px] leading-[17px] tracking-normal flex justify-center items-center w-[60px] h-[28px] border-[1px] bg-[#FFFFFF0B] rounded-[14px] border-[#525252]">
                Hall A
              </div>
              <div className="font-[Geist] font-medium text-[12.8px] leading-[17px] tracking-normal flex justify-center items-center w-[60px] h-[28px] border-[1px] bg-[#FFFFFF0B] rounded-[14px] border-[#525252]">
                Hall B
              </div>
              <div className="font-[Geist] font-medium text-[12.8px] leading-[17px] tracking-normal flex justify-center items-center w-[60px] h-[28px] border-[1px] bg-[#FFFFFF0B] rounded-[14px] border-[#525252]">
                Hall C
              </div>
              <div className="font-[Geist] font-medium text-[12.8px] leading-[17px] tracking-normal flex justify-center items-center w-[60px] h-[28px] border-[1px] bg-[#FFFFFF0B] rounded-[14px] border-[#525252]">
                Hall D
              </div>
              <div className="font-[Geist] font-medium text-[12.8px] leading-[17px] tracking-normal flex justify-center items-center w-[60px] h-[28px] border-[1px] bg-[#FFFFFF0B] rounded-[14px] border-[#525252]">
                Hall E
              </div>
            </div>
            <div className="w-[full] h-[1px] bg-[#525252] mt-[28px]"></div>
          </main>

        <MovieList movies={movies} />
        </div>
      </div>
    </div>
  );
}
