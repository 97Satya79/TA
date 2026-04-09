const MovieCard = ({
  movie,
  isFavourite,
  watched,
  userRating,
  onToggleFavourite,
  onToggleWatched,
  onOpenDetails
}) => {
  return (
    <article className="movie-card">
      <div className="poster-shell">
        <div className="poster-overlay" />
        <img
          src={movie.poster_url || "https://via.placeholder.com/300x450?text=Movie"}
          alt={movie.title}
          className="movie-poster"
        />
        <span className={watched ? "watch-badge watched" : "watch-badge"}>
          {watched ? "Watched" : "Unwatched"}
        </span>
      </div>

      <div className="movie-body">
        <div className="movie-heading-row">
          <h3>{movie.title}</h3>
          <span className="rating-chip">{movie.rating}</span>
        </div>

        <p className="meta-line">
          {movie.genre} | {movie.release_year}
        </p>

        <p className="movie-description">
          {movie.description.length > 110
            ? `${movie.description.slice(0, 110)}...`
            : movie.description}
        </p>

        {watched && userRating ? (
          <p className="user-rating-text">
            Your rating: {"★".repeat(userRating)}
            {"☆".repeat(5 - userRating)}
          </p>
        ) : null}

        <div className="card-actions">
          <button className="ghost-button" onClick={() => onOpenDetails(movie)}>
            Details
          </button>
          <button
            className={isFavourite ? "accent-button active" : "accent-button"}
            onClick={() => onToggleFavourite(movie.id)}
          >
            {isFavourite ? "Remove Favourite" : "Add Favourite"}
          </button>
          <button className="toggle-button" onClick={() => onToggleWatched(movie.id)}>
            Mark as {watched ? "Unwatched" : "Watched"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default MovieCard;
