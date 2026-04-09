import { useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Controls from "./components/Controls";
import MovieGrid from "./components/MovieGrid";
import FavouritesPanel from "./components/FavouritesPanel";
import MovieDetailsModal from "./components/MovieDetailsModal";
import Footer from "./components/Footer";
import AuthScreen from "./components/AuthScreen";
import RatingModal from "./components/RatingModal";
import { useMovies } from "./context/MovieContext";
import { useAuth } from "./context/AuthContext";

const App = () => {
  const { user, isAuthenticated, authLoading, logout } = useAuth();
  const {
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
    toggleFavourite,
    toggleWatched,
    rateMovie
  } = useMovies();

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [activeView, setActiveView] = useState("browse");
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [ratingMovie, setRatingMovie] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const featuredMovie = useMemo(() => {
    if (!movies.length) {
      return null;
    }

    return [...movies].sort((first, second) => Number(second.rating) - Number(first.rating))[0];
  }, [movies]);

  const displayedMovies = useMemo(() => {
    if (activeView === "favourites") {
      return favouriteMovies;
    }

    return movies;
  }, [activeView, favouriteMovies, movies]);

  const movieById = useMemo(() => {
    return [...movies, ...favouriteMovies].reduce((accumulator, movie) => {
      accumulator[movie.id] = movie;
      return accumulator;
    }, {});
  }, [movies, favouriteMovies]);

  const openAuthModal = () => {
    setError("");
    setAuthModalOpen(true);
  };

  const handleChangeView = (nextView) => {
    if (nextView === "favourites" && !isAuthenticated) {
      openAuthModal();
      return;
    }

    setActiveView(nextView);
  };

  const handleToggleFavourite = async (movieId) => {
    const result = await toggleFavourite(movieId);

    if (result?.requiresAuth) {
      openAuthModal();
    }
  };

  const handleToggleWatched = async (movieId) => {
    const result = await toggleWatched(movieId);

    if (result?.requiresAuth) {
      openAuthModal();
      return;
    }

    if (result?.requiresRating) {
      const movieToRate = movieById[movieId] || null;
      setRatingMovie(movieToRate);
    }
  };

  const handleSaveRating = async (movieId, rating, review) => {
    const ratedMovie = movieById[movieId];
    const result = await rateMovie(movieId, rating, review);

    if (result?.requiresAuth) {
      openAuthModal();
      return;
    }

    if (!result?.failed) {
      setSuccessMessage(
        `Thanks for your review and ${rating}/5 rating for ${ratedMovie?.title || "this movie"}.`
      );
      setRatingMovie(null);
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  if (authLoading) {
    return <div className="center-screen">Restoring your session...</div>;
  }

  return (
    <div className="app-shell">
      <div className="background-orb orb-one" />
      <div className="background-orb orb-two" />

      <Navbar
        activeView={activeView}
        onChangeView={handleChangeView}
        favouriteCount={favourites.length}
        isAuthenticated={isAuthenticated}
        onOpenAuth={openAuthModal}
        user={user}
        onLogout={logout}
      />

      <main className="page-content">
        <Hero
          featuredMovie={featuredMovie}
          movieCount={movies.length}
          favouriteCount={favourites.length}
          watchedCount={Object.values(watchStatus).filter((entry) => entry?.watched).length}
          isFavourite={featuredMovie ? favourites.includes(featuredMovie.id) : false}
          watched={featuredMovie ? Boolean(watchStatus[featuredMovie.id]?.watched) : false}
          onOpenDetails={setSelectedMovie}
          onToggleFavourite={handleToggleFavourite}
          onToggleWatched={handleToggleWatched}
        />

        <Controls
          search={search}
          onSearchChange={setSearch}
          genre={genre}
          onGenreChange={setGenre}
          genres={genres}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
        />

        {error ? <p className="status-card error-card">{error}</p> : null}
        {successMessage ? <p className="status-card success-card">{successMessage}</p> : null}

        {activeView === "favourites" ? (
          <FavouritesPanel
            movies={displayedMovies}
            loading={favouritesLoading}
            favourites={favourites}
            watchStatus={watchStatus}
            onToggleFavourite={handleToggleFavourite}
            onToggleWatched={handleToggleWatched}
            onOpenDetails={setSelectedMovie}
          />
        ) : (
          <>
            <section className="section-header">
              <div>
                <p className="eyebrow">Now Browsing</p>
                <h2>Popular titles in the catalogue</h2>
              </div>
              <p className="section-copy">
                Explore the full list, open details, and save anything you want to watch later.
              </p>
            </section>

            <MovieGrid
              movies={displayedMovies}
              loading={loading}
              favourites={favourites}
              watchStatus={watchStatus}
              onToggleFavourite={handleToggleFavourite}
              onToggleWatched={handleToggleWatched}
              onOpenDetails={setSelectedMovie}
            />
          </>
        )}
      </main>

      <Footer />

      <MovieDetailsModal
        movie={selectedMovie}
        isFavourite={selectedMovie ? favourites.includes(selectedMovie.id) : false}
        watched={selectedMovie ? Boolean(watchStatus[selectedMovie.id]?.watched) : false}
        userRating={selectedMovie ? watchStatus[selectedMovie.id]?.rating || 0 : 0}
        userReview={selectedMovie ? watchStatus[selectedMovie.id]?.review || "" : ""}
        onClose={() => setSelectedMovie(null)}
        onToggleFavourite={handleToggleFavourite}
        onToggleWatched={handleToggleWatched}
        onOpenRating={setRatingMovie}
      />

      <RatingModal
        movie={ratingMovie}
        initialRating={ratingMovie ? watchStatus[ratingMovie.id]?.rating || 0 : 0}
        initialReview={ratingMovie ? watchStatus[ratingMovie.id]?.review || "" : ""}
        onClose={() => setRatingMovie(null)}
        onSave={handleSaveRating}
      />

      {authModalOpen ? (
        <AuthScreen
          onClose={() => setAuthModalOpen(false)}
          title="Sign in to save favourites and track watched movies."
          description="Browsing is open to everyone. Login is only needed when you want to save favourites, open your favourites list, or update watched status."
        />
      ) : null}
    </div>
  );
};

export default App;
