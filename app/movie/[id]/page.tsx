import MovieHeader from "@/components/MovieHeader";
import MovieOpen from "@/components/MovieOpen";
import { getNowPlayingMovies } from "@/libs/tmdb";

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const movies = await getNowPlayingMovies();
  return (
    <div>
      <MovieHeader />
      <div className="mt-[72px]"><MovieOpen movie={movies} /></div>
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
        <div className="w-[96px] h-[64px] mt-[24px] rounded-[14px] border-[1px] border-[#525252] flex flex-col justify-center items-center ">
          <p className="font-[Geist] text-black dark:text-[#FAFAFA] font-bold text-[10px] leading-[13px] tracking-[0px]">
            TODAY
          </p>
          <p className="font-[Geist] text-black dark:text-[#FAFAFA] font-bold text-[14px] leading-[18px] tracking-[0px]">
            Nov 12
          </p>
        </div>
        <div className="w-[73px] h-[48px] rounded-[10px] border-[1px] border-black dark:border-[#E5E5E5] text-black dark:text-[#E7E5E4] font-[Geist] mt-[20px] font-medium text-[14px] leading-[18px] flex justify-center items-center">
          10:00
        </div>
      </div>
    </div>
  );
}
