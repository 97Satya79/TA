import StarRating from "./StarRating";

const MovieDetailsModal = ({
  movie,
  isFavourite,
  watched,
  userRating,
  userReview,
  onClose,
  onToggleFavourite,
  onToggleWatched,
  onOpenRating
}) => {
  if (!movie) {
    return null;
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          Close
        </button>

        <div className="modal-layout">
          <img
            src={movie.poster_url || "https://via.placeholder.com/300x450?text=Movie"}
            alt={movie.title}
            className="modal-poster"
          />

          <div className="modal-content">
            <p className="eyebrow">Movie Details</p>
            <h2>{movie.title}</h2>
            <p className="modal-meta">
              {movie.genre} | {movie.release_year} | Rating {movie.rating}
            </p>
            <p className="modal-description">{movie.description}</p>

            <div className="modal-status-row">
              <span className={watched ? "watch-badge watched" : "watch-badge"}>
                {watched ? "Watched" : "Unwatched"}
              </span>
              <span className={isFavourite ? "favourite-state active" : "favourite-state"}>
                {isFavourite ? "In Favourites" : "Not in Favourites"}
              </span>
            </div>

            {watched ? (
              <div className="modal-rating-block">
                <p className="section-copy">Your watched rating</p>
                <StarRating value={userRating} onChange={() => {}} />
                {userReview ? <p className="saved-review-text">"{userReview}"</p> : null}
              </div>
            ) : null}

            <div className="card-actions">
              <button
                className={isFavourite ? "accent-button active" : "accent-button"}
                onClick={() => onToggleFavourite(movie.id)}
              >
                {isFavourite ? "Remove Favourite" : "Add Favourite"}
              </button>
              <button className="toggle-button" onClick={() => onToggleWatched(movie.id)}>
                Mark as {watched ? "Unwatched" : "Watched"}
              </button>
              {watched ? (
                <button className="ghost-button" onClick={() => onOpenRating(movie)}>
                  Update Rating
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsModal;
