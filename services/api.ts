// api/tmdb.ts
export const TMDB_CONFIG = {
  BASE_URL: 'https://api.themoviedb.org/3',
  API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`,
  },
};

export const fetchPMovies = async ({ query }: { query: string }) => {
  const endpoint = query
    ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: TMDB_CONFIG.headers,
  });

  if (!response.ok) throw new Error('Failed to fetch movies');

  const data = await response.json();
  return data.results;
};

// ✅ دالة جديدة تجيب تفاصيل الفيلم + الممثلين
export const fetchMovieDetails = async (id: string) => {
  const endpoint = `${TMDB_CONFIG.BASE_URL}/movie/${id}?append_to_response=credits,videos`;

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: TMDB_CONFIG.headers,
  });

  if (!response.ok) throw new Error('Failed to fetch movie details');

  const data = await response.json();
  return data;
};


export const fetchTrendingMovies = async () => {
  const endpoint = `${TMDB_CONFIG.BASE_URL}/trending/movie/week`;

  const response = await fetch(endpoint, {
    method: "GET",
    headers: TMDB_CONFIG.headers,
  });

  if (!response.ok) {
    throw new Error("Failed to fetch trending movies");
  }

  const data = await response.json();
  return data.results;
};

