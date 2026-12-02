type Hall = {
  rows: number;
  columns: string[];
  aislesAfter: string[];
  removed: string[];
  viprow: string[];
};

type Hall = {
  rows: number;
  columns: number;
  aislesAfter: number[];
  removed: string[];
  vipRows: string[];
};

type Movie = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  title: string;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

type MovieWithSlot = Movie & {
  hall: HallId;
  time: string;
};