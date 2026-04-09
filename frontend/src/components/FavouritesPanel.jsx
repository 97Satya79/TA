import MovieGrid from "./MovieGrid";

const FavouritesPanel = ({
  movies,
  loading,
  favourites,
  watchStatus,
  onToggleFavourite,
  onToggleWatched,
  onOpenDetails
}) => {
  return (
    <section>
      <div className="section-header">
        <div>
          <p className="eyebrow">Your Watchlist</p>
          <h2>Saved movies worth revisiting</h2>
        </div>
        <p className="section-copy">
          All titles here were saved to your account, so they stay available across sessions.
        </p>
      </div>

      <MovieGrid
        movies={movies}
        loading={loading}
        favourites={favourites}
        watchStatus={watchStatus}
        onToggleFavourite={onToggleFavourite}
        onToggleWatched={onToggleWatched}
        onOpenDetails={onOpenDetails}
      />
    </section>
  );
};

export default FavouritesPanel;
