import { useMemo, useState } from "react";

const StarRating = ({ value, onChange, interactive = false }) => {
  const stars = useMemo(() => [1, 2, 3, 4, 5], []);
  const [dragging, setDragging] = useState(false);

  const updateRating = (nextValue) => {
    if (!interactive) {
      return;
    }

    onChange(nextValue);
  };

  return (
    <div
      className={interactive ? "star-rating interactive" : "star-rating"}
      onPointerUp={() => setDragging(false)}
      onPointerLeave={() => setDragging(false)}
    >
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          className={star <= value ? "star-button filled" : "star-button"}
          onPointerDown={() => {
            if (!interactive) {
              return;
            }

            setDragging(true);
            updateRating(star);
          }}
          onPointerEnter={() => {
            if (dragging) {
              updateRating(star);
            }
          }}
          onClick={() => updateRating(star)}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default StarRating;
