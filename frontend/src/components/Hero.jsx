const Hero = ({
  featuredMovie,
  movieCount,
  favouriteCount,
  watchedCount,
  isFavourite,
  watched,
  onOpenDetails,
  onToggleFavourite,
  onToggleWatched
}) => {
  return (
    <section className="hero">
      <div className="hero-poster-column">
        <div className="featured-poster-card">
          <img
            src={featuredMovie?.poster_url || "https://via.placeholder.com/320x460?text=Movie"}
            alt={featuredMovie?.title || "Featured movie"}
            className="featured-poster"
          />
          <div className="featured-poster-glow" />
          <button className="hero-primary-button" onClick={() => featuredMovie && onOpenDetails(featuredMovie)}>
            View Details
          </button>
        </div>
      </div>

      <div className="hero-feature-card">
        <p className="eyebrow">Featured Tonight</p>
        <h1>{featuredMovie?.title || "Find your next favourite film."}</h1>
        <div className="hero-rating-row">
          <span className="featured-rating">IMDb-style pick {featuredMovie?.rating || "--"}</span>
          <span className="hero-meta-chip">
            {featuredMovie?.genre || "Curated"} | {featuredMovie?.release_year || "Now"}
          </span>
        </div>
        <p className="hero-text">
          {featuredMovie?.description ||
            "Browse a curated movie catalogue, search in real time, and save anything worth revisiting in your watchlist."}
        </p>

        <div className="hero-highlights">
          <span className="hero-pill">Live Search</span>
          <span className="hero-pill">Genre Filters</span>
          <span className="hero-pill">SQL Watchlist</span>
        </div>

        <div className="hero-actions">
          <button className="hero-primary-button" onClick={() => featuredMovie && onToggleFavourite(featuredMovie.id)}>
            {isFavourite ? "Remove from Watchlist" : "Save to Watchlist"}
          </button>
          <button className="hero-secondary-button" onClick={() => featuredMovie && onToggleWatched(featuredMovie.id)}>
            Mark as {watched ? "Unwatched" : "Watched"}
          </button>
          <button className="ghost-button" onClick={() => featuredMovie && onOpenDetails(featuredMovie)}>
            Trailer Style View
          </button>
        </div>

        <div className="stats-panel">
          <div className="stat-card">
            <span className="stat-value">{movieCount}</span>
            <span className="stat-label">Titles in catalogue</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{favouriteCount}</span>
            <span className="stat-label">Saved in watchlist</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{watchedCount}</span>
            <span className="stat-label">Marked watched</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
