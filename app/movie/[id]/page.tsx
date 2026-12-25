import MovieHeader from "@/components/MovieHeader";
import MovieMainOpen from "@/components/MovieMainOpen";
import { getMovieDetails, getNowPlayingMovies } from "@/libs/tmdb";
import DateSelector from "@/components/DateSelector";
import GutalniUl from "@/components/gutalni-ul";

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const movieDetailpage = await getMovieDetails(Number(id));

  console.log(movieDetailpage);

  const movies = await getNowPlayingMovies();
  const movieDetail = movies.find((movie) => movie.id === Number(id));

  console.log(movieDetail);

  return (
    <div>
      <MovieHeader />
      <div className="mt-[72px]">
        {movieDetail && <MovieMainOpen movie={movieDetail} />}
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
        <div className="flex">
          {movieDetail && (
            <DateSelector movie={movieDetail} hall={movieDetail.hall} />
          )}
        </div>
      </div>
      <GutalniUl />
    </div>
  );
}
