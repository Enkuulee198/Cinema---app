import MovieHeader from "@/components/MovieHeader";
import { getNowPlayingMovies } from "@/libs/tmdb";
import Main from "./Main";
import GutalniUl from "@/components/gutalni-ul";


export default async function HomePage() {
  const movies = await getNowPlayingMovies();

  return (
    <div>
      <MovieHeader />
      <Main movies={movies} />
      <GutalniUl />
    </div>
  );
}
