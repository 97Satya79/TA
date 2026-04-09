const TMDB_API_BASE = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const MAX_MOVIE_PAGES = 10;

const readToken = import.meta.env.VITE_TMDB_READ_TOKEN;
const apiKey = import.meta.env.VITE_TMDB_API_KEY;

const buildQueryString = (params = {}) => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.append(key, value);
    }
  });

  if (!readToken && apiKey) {
    searchParams.append("api_key", apiKey);
  }

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
};

const getHeaders = () => {
  if (!readToken) {
    return {};
  }

  return {
    Authorization: `Bearer ${readToken}`
  };
};

const requestTmdb = async (path, params = {}) => {
  const response = await fetch(`${TMDB_API_BASE}${path}${buildQueryString(params)}`, {
    headers: getHeaders()
  });

  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload?.status_message || "TMDB request failed");
  }

  return payload;
};

const fetchPagedResults = async (path, params = {}) => {
  const firstPage = await requestTmdb(path, {
    ...params,
    page: 1
  });

  const totalPages = Math.min(Number(firstPage.total_pages || 1), MAX_MOVIE_PAGES);
  const remainingRequests = [];

  for (let page = 2; page <= totalPages; page += 1) {
    remainingRequests.push(
      requestTmdb(path, {
        ...params,
        page
      })
    );
  }

  const remainingPages = await Promise.all(remainingRequests);

  return [firstPage, ...remainingPages]
    .flatMap((payload) => payload.results || [])
    .filter(Boolean);
};

export const getTmdbImageUrl = (path) =>
  path ? `${TMDB_IMAGE_BASE}${path}` : "";

export const fetchTmdbGenres = async () => {
  const payload = await requestTmdb("/genre/movie/list", {
    language: "en-US"
  });

  return payload.genres || [];
};

export const discoverTmdbMovies = async () => {
  return fetchPagedResults("/discover/movie", {
    include_adult: "false",
    include_video: "false",
    language: "en-US",
    sort_by: "popularity.desc"
  });
};

export const searchTmdbMovies = async (query) => {
  return fetchPagedResults("/search/movie", {
    query,
    include_adult: "false",
    language: "en-US"
  });
};

export const fetchTmdbMovieById = async (movieId) => {
  return requestTmdb(`/movie/${movieId}`, {
    language: "en-US"
  });
};
