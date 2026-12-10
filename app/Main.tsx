"use client";

import { useState } from "react";
import { MovieList } from "@/components/MovieList";
import MovieHalls from "@/components/MovieHalls";
import MovieOpen from "@/components/MovieOpen";
import MovieSearch from "@/components/MovieSearch";


export default function Main({ movies }: { movies: Movie[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const handleFilter = (filterValue: string) => {
    setFilter(filterValue);
  };

  const filteredMovies = movies.filter(
    (movie) => (filter === "All" || movie.hall === filter) &&
    movie.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="w-full min-h-screen flex flex-col items-center pt-[50px]">
      <div className="w-full max-w-[1440px] min-h-screen ">
        <main className="w-full flex flex-col justify-center mt-[20px]">
          <MovieOpen movie={movies[0]} />
          <div className="search  flex justify-between ml-[32px] mr-[32px] pt-[46px]">
            <div className="flex gap-[11px]">
              <div className="text-black dark:text-[#FAFAFA] font-[Geist] font-bold text-[30px] leading-[39px] tracking-[-0.75px] text-[#FAFAFA]">
                Now showing
              </div>
              <div className="font-[Geist] font-normal text-[14px] leading-[18px] tracking-[-0.75px] mt-[20px]">
                20 movies
              </div>
            </div>

            <MovieSearch query={query} setQuery={setQuery} />
          </div>

          <MovieHalls selectedHall={filter} setSelectedHall={handleFilter} />

          <div className="w-[full] h-[1px] bg-[#525252] mt-[28px]"></div>
        </main>

        <MovieList movies={filteredMovies} />
      </div>
    </div>
  );
}
