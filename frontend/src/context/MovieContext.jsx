import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  addFavouriteMovie,
  fetchFavouriteMovies,
  fetchWatchStatuses,
  isUnauthorizedError,
  removeFavouriteMovie,
  updateWatchStatus
} from "../services/api";
import { useAuth } from "./AuthContext";
import {
  discoverTmdbMovies,
  fetchTmdbGenres,
  fetchTmdbMovieById,
  getTmdbImageUrl,
  searchTmdbMovies
} from "../services/tmdb";

const MovieContext = createContext(null);

const normalizeTmdbMovie = (movie, genresById) => {
  const genreIds = movie.genre_ids || movie.genres?.map((genre) => genre.id) || [];
  const genreNames = movie.genres?.map((genre) => genre.name) || genreIds
    .map((genreId) => genresById[genreId])
    .filter(Boolean);

  const ratingNumber = Number(movie.vote_average || 0);
  const releaseYear = movie.release_date ? String(movie.release_date).slice(0, 4) : "TBA";

  return {
    id: movie.id,
    title: movie.title,
    genre: genreNames.length ? genreNames.join(", ") : "Uncategorized",
    genre_names: genreNames,
    genre_ids: genreIds,
    rating: ratingNumber ? ratingNumber.toFixed(1) : "N/A",
    release_year: releaseYear,
    description: movie.overview?.trim() || "No synopsis is available yet for this title.",
    poster_url: getTmdbImageUrl(movie.poster_path || movie.backdrop_path),
    backdrop_url: getTmdbImageUrl(movie.backdrop_path),
    popularity: Number(movie.popularity || 0)
  };
};

const sortMovies = (movieList, sortBy, sortOrder) => {
  const direction = sortOrder === "desc" ? -1 : 1;
  const sorted = [...movieList];

  sorted.sort((first, second) => {
    if (sortBy === "rating") {
      return (Number(first.rating) - Number(second.rating)) * direction;
    }

    if (sortBy === "release_year") {
      return (Number(first.release_year) - Number(second.release_year)) * direction;
    }

    return first.title.localeCompare(second.title) * direction;
  });

  return sorted;
};

export const MovieProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [movies, setMovies] = useState([]);
  const [favouritesLoading, setFavouritesLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [sortBy, setSortBy] = useState("title");
  const [sortOrder, setSortOrder] = useState("asc");
  const [genres, setGenres] = useState(["All"]);
  const [genresById, setGenresById] = useState({});
  const [favourites, setFavourites] = useState([]);
  const [watchStatus, setWatchStatus] = useState({});
  const [movieCache, setMovieCache] = useState({});

  const getWatchEntry = (movieId) =>
    watchStatus[movieId] || { watched: false, rating: 0, review: "" };

  const favouriteMovies = useMemo(
    () => favourites.map((movieId) => movieCache[movieId]).filter(Boolean),
    [favourites, movieCache]
  );

  const mergeMoviesIntoCache = (movieList) => {
    setMovieCache((current) => {
      const next = { ...current };
      movieList.forEach((movie) => {
        next[movie.id] = movie;
      });
      return next;
    });
  };

  const hydrateMovieDetails = async (movieIds, genreMap) => {
    if (!movieIds.length) {
      return;
    }

    const uncachedIds = movieIds.filter((movieId) => !movieCache[movieId]);

    if (!uncachedIds.length) {
      return;
    }

    const fetchedMovies = await Promise.all(
      uncachedIds.map((movieId) => fetchTmdbMovieById(movieId))
    );

    const normalizedMovies = fetchedMovies.map((movie) => normalizeTmdbMovie(movie, genreMap));
    mergeMoviesIntoCache(normalizedMovies);
  };

  useEffect(() => {
    const loadGenres = async () => {
      try {
        const genreList = await fetchTmdbGenres();
        const mappedGenres = genreList.reduce((accumulator, entry) => {
          accumulator[entry.id] = entry.name;
          return accumulator;
        }, {});

        setGenresById(mappedGenres);
        setGenres(["All", ...genreList.map((entry) => entry.name)]);
      } catch (loadError) {
        setError("TMDB genres could not be loaded. Please check your TMDB API setup.");
      }
    };

    loadGenres();
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      loadMovies();
    }, 250);

    return () => clearTimeout(timeoutId);
  }, [search, genre, sortBy, sortOrder, genresById]);

  useEffect(() => {
    if (isAuthenticated && user) {
      loadUserData(user.id);
      return;
    }

    setFavourites([]);
    setWatchStatus({});
  }, [isAuthenticated, user]);

  const loadMovies = async () => {
    try {
      setLoading(true);
      setError("");

      const genreId =
        genre === "All"
          ? null
          : Number(
              Object.entries(genresById).find(([, genreName]) => genreName === genre)?.[0] || 0
            );

      const movieData = search.trim()
        ? await searchTmdbMovies(search.trim())
        : await discoverTmdbMovies();

      let normalizedMovies = movieData.map((movie) => normalizeTmdbMovie(movie, genresById));

      if (genreId) {
        normalizedMovies = normalizedMovies.filter((movie) =>
          movie.genre_ids.includes(genreId)
        );
      }

      normalizedMovies = sortMovies(normalizedMovies, sortBy, sortOrder);
      mergeMoviesIntoCache(normalizedMovies);
      setMovies(normalizedMovies);
    } catch (loadError) {
      setError("Unable to load movies from TMDB. Please check your TMDB API setup.");
    } finally {
      setLoading(false);
    }
  };

  const loadUserData = async (userId) => {
    try {
      setFavouritesLoading(true);
      const [favouriteData, watchData] = await Promise.all([
        fetchFavouriteMovies(userId),
        fetchWatchStatuses(userId)
      ]);

      const favouriteIds = favouriteData.map((entry) => Number(entry.movie_id));
      setFavourites(favouriteIds);
      await hydrateMovieDetails(favouriteIds, genresById);

      const mappedStatus = watchData.reduce((accumulator, entry) => {
        accumulator[entry.movie_id] = {
          watched: Boolean(entry.watched),
          rating: entry.user_rating ? Number(entry.user_rating) : 0,
          review: entry.review_text || ""
        };
        return accumulator;
      }, {});

      setWatchStatus(mappedStatus);
    } catch (loadError) {
      if (isUnauthorizedError(loadError)) {
        setFavourites([]);
        setWatchStatus({});
        return;
      }

      setError("Movie list loaded, but your watchlist or watched status could not be fetched.");
    } finally {
      setFavouritesLoading(false);
    }
  };

  const toggleFavourite = async (movieId) => {
    if (!user) {
      return { requiresAuth: true };
    }

    const isFavourite = favourites.includes(movieId);
    const previous = favourites;

    setFavourites((current) =>
      isFavourite ? current.filter((id) => id !== movieId) : [...current, movieId]
    );

    try {
      if (isFavourite) {
        await removeFavouriteMovie(user.id, movieId);
      } else {
        await addFavouriteMovie(user.id, movieId);
      }

      return { requiresAuth: false };
    } catch (toggleError) {
      setFavourites(previous);
      if (isUnauthorizedError(toggleError)) {
        return { requiresAuth: true };
      }

      setError(toggleError.message || "Favourite action failed. Please try again.");
      return { requiresAuth: false, failed: true };
    }
  };

  const toggleWatched = async (movieId) => {
    if (!user) {
      return { requiresAuth: true };
    }

    const currentEntry = getWatchEntry(movieId);
    const nextValue = !currentEntry.watched;

    if (nextValue) {
      return { requiresRating: true };
    }

    const previous = watchStatus;

    setWatchStatus((current) => ({
      ...current,
      [movieId]: {
        watched: false,
        rating: 0,
        review: ""
      }
    }));

    try {
      await updateWatchStatus(user.id, movieId, false, null, "");
      return { requiresAuth: false };
    } catch (toggleError) {
      setWatchStatus(previous);
      if (isUnauthorizedError(toggleError)) {
        return { requiresAuth: true };
      }

      setError(toggleError.message || "Watch status update failed. Please try again.");
      return { requiresAuth: false, failed: true };
    }
  };

  const rateMovie = async (movieId, rating, review) => {
    if (!user) {
      return { requiresAuth: true };
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      setError("Please choose a rating from 1 to 5 stars.");
      return { requiresAuth: false, failed: true };
    }

    if (!review?.trim()) {
      setError("Please add a short review before saving.");
      return { requiresAuth: false, failed: true };
    }

    const previous = watchStatus;

    setWatchStatus((current) => ({
      ...current,
      [movieId]: {
        watched: true,
        rating,
        review: review.trim()
      }
    }));

    try {
      await updateWatchStatus(user.id, movieId, true, rating, review.trim());
      return { requiresAuth: false };
    } catch (toggleError) {
      setWatchStatus(previous);
      if (isUnauthorizedError(toggleError)) {
        return { requiresAuth: true };
      }

      setError(toggleError.message || "Rating could not be saved. Please try again.");
      return { requiresAuth: false, failed: true };
    }
  };

  const value = useMemo(
    () => ({
      movies,
      favouriteMovies,
      favouritesLoading,
      loading,
      error,
      search,
      setSearch,
      genres,
      genre,
      setGenre,
      sortBy,
      setSortBy,
      sortOrder,
      setSortOrder,
      favourites,
      watchStatus,
      setError,
      getWatchEntry,
      toggleFavourite,
      toggleWatched,
      rateMovie
    }),
    [
      movies,
      favouriteMovies,
      favouritesLoading,
      loading,
      error,
      search,
      genres,
      genre,
      sortBy,
      sortOrder,
      favourites,
      watchStatus,
      user
    ]
  );

  return <MovieContext.Provider value={value}>{children}</MovieContext.Provider>;
};

export const useMovies = () => {
  const context = useContext(MovieContext);

  if (!context) {
    throw new Error("useMovies must be used inside MovieProvider");
  }

  return context;
};
