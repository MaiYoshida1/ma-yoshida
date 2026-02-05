export type Movie = {
  movie_id: number;
  title: string;
  country: string | null;
  release_date: string | null;
  runtime_minutes: number | null;
  overview: string | null;
  image: string | null;
  genres: string | null;
  casts: string | null;
  director: string | null;
  rating: string | number | null;
  sort: number | null;
};

export type MoviesResponse = { data: Movie[] };
export type MovieResponse = { data: Movie };
