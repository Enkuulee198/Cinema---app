import MovieCard from "./MovieCard";

type Props = {
  movies: Movie[];
};

export const MovieList = ({ movies }: Props) => {
  return (
    <div className="flex gap-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};