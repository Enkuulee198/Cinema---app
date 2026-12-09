import MovieHeader from "@/components/MovieHeader";
import MovieOpen from "@/components/MovieOpen";
import { getNowPlayingMovies } from "@/libs/tmdb";
import { Seats } from "./Seats";
import DateSelector from "@/components/DateSelector";

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const movies = await getNowPlayingMovies();

  return (
    <div>
      <MovieHeader />
      <div className="mt-[72px]">
        <MovieOpen movie={movies} />
      </div>
      <div className="pl-[112px] pr-[112px] pt-[51px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-[12px]">
            <div className="font-[Geist] flex justify-center items-center font-bold text-[12px] leading-[16px] tracking-[0px] w-[32px] h-[32px] rounded-[50%] bg-[#E5E5E51A] text-black dark:text-[#FAFAFA]">
              01
            </div>
            <p className="font-[Geist] font-semibold text-[20px] leading-[26px] tracking-[0px] text-black dark:text-[#FAFAFA]">
              Pick your moment
            </p>
          </div>
          <p className="font-[Geist] font-normal text-[12px] leading-[16px] text-[#A1A1A1] tracking-[0px]">
            Asia/Ulaanbaatar
          </p>
        </div>
        <DateSelector />
      </div>
      <div className="pl-[112px] pr-[112px] h-full w-full">
        <div className=" flex items-center justify-between ">
          <div className="flex items-center gap-[12px] mt-[48px]">
            <div className="font-[Geist] flex justify-center items-center font-bold text-[12px] leading-[16px] tracking-[0px] w-[32px] h-[32px] rounded-[50%] bg-[#E5E5E51A] text-black dark:text-[#FAFAFA]">
              02
            </div>
            <p className="font-[Geist] font-semibold text-[20px] leading-[26px] tracking-[0px] text-black dark:text-[#FAFAFA]">
              Find your favorite seat
            </p>
          </div>
          <div className="">Hall A</div>
        </div>
        <div className="flex mt-[24px] justify-center items-center w-[884px] h-[507.5px] rounded-[18px] border-[1px] bg-[#171717] border-[#525252]">
          <Seats hall="A" />
        </div>
      </div>
    </div>
  );
}
