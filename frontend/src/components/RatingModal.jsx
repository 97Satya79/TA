import { useEffect, useState } from "react";
import StarRating from "./StarRating";

const RatingModal = ({ movie, initialRating = 0, initialReview = "", onClose, onSave }) => {
  const [rating, setRating] = useState(initialRating);
  const [review, setReview] = useState(initialReview);

  useEffect(() => {
    setRating(initialRating);
    setReview(initialReview);
  }, [movie?.id]);

  if (!movie) {
    return null;
  }

  const submitReview = () => {
    if (!rating || !review.trim()) {
      return;
    }

    onSave(movie.id, rating, review);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card rating-modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          Close
        </button>

        <p className="eyebrow">Rate This Movie</p>
        <h2>{movie.title}</h2>
        <p className="modal-description">
          Marking a movie as watched now requires a rating out of 5 stars. Drag across
          the stars or click one to choose your score, then leave a short review.
        </p>

        <StarRating value={rating} onChange={setRating} interactive />

        <p className="rating-helper">
          {rating ? `Selected rating: ${rating} / 5` : "Choose a rating to continue"}
        </p>

        <div className="review-box">
          <label htmlFor="movie-review">Short review</label>
          <textarea
            id="movie-review"
            value={review}
            onChange={(event) => setReview(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                submitReview();
              }
            }}
            placeholder="Write what you thought about this movie..."
            maxLength={400}
          />
          <span className="review-count">{review.length}/400</span>
        </div>

        <div className="card-actions">
          <button
            className="hero-primary-button"
            onClick={submitReview}
            disabled={!rating || !review.trim()}
          >
            Save Rating & Review
          </button>
          <button className="ghost-button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default RatingModal;
