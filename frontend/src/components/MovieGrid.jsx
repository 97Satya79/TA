import MovieCard from "./MovieCard";

const MovieGrid = ({
  movies,
  loading,
  favourites,
  watchStatus,
  onToggleFavourite,
  onToggleWatched,
  onOpenDetails
}) => {
  if (loading) {
    return <p className="status-card">Loading movies...</p>;
  }

  if (!movies.length) {
    return <p className="status-card">No movies matched the current filters.</p>;
  }

  return (
    <section className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isFavourite={favourites.includes(movie.id)}
          watched={Boolean(watchStatus[movie.id]?.watched)}
          userRating={watchStatus[movie.id]?.rating || 0}
          onToggleFavourite={onToggleFavourite}
          onToggleWatched={onToggleWatched}
          onOpenDetails={onOpenDetails}
        />
      ))}
    </section>
  );
};

export default MovieGrid;
