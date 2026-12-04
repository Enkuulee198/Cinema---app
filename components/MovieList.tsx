import { Key } from "lucide-react";
import MovieCard from "./MovieCard";

type Props = {
  movies: Movie[];
};

export const MovieList = ({ movies }: Props) => {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-5 gap-[20px]">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};
