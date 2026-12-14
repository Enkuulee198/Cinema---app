import { cache } from "react";
import { hallIds, SHOWTIMES, type HallId } from "@/constants/hall";
import { log } from "console";
import { console } from "inspector";

export const requestMoviesData = async <T>(path: string): Promise<T> => {
  try {
    const apikey = process.env.TMDB_API_KEY;

    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${path}?api_key=${apikey}`,
      { next: { revalidate: 3600 } },
    );

    const result = await response.json();

    return result;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

const getSlot = (index: number): { hall: HallId; time: string } => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length)],
});

export const getNowPlayingMovies = cache(async (): Promise<MovieWithSlot[]> => {
  const movies = await requestMoviesData<{ results: Movie[] }>("now_playing");

  return movies.results.map((movie, index) => ({
    ...movie,
    ...getSlot(index),
  }));
});
export type MovieWithSlot = Movie & {
  hall: HallId;
  time: string;
};
export const getMovieDetails = cache(async (movieId: number) => {
  try {
    const apiKey = process.env.API_KEY;
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}&append_to_response=videos,credits`,
      { next: { revalidate: 3600 } },
    );

    const result = await response.json();

    console.log("Movie Details:", result);

    return result as Movie;
  } catch (error) {
    console.log(error);
  }
});
