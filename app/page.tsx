import MovieHeader from "@/components/MovieHeader";
import { getNowPlayingMovies } from "@/libs/tmdb";
import Main from "./Main";

import Tovchluur from "@/components/tovchluur";

export default async function HomePage() {
  const movies = await getNowPlayingMovies();

  return (
    <div>
      <MovieHeader />
      <Main movies={movies} />
        <Tovchluur />
    </div>
  );
}
