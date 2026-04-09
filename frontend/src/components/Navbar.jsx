import logoImage from "../assets/moviescope-logo.png";

const Navbar = ({
  activeView,
  onChangeView,
  favouriteCount,
  isAuthenticated,
  onOpenAuth,
  user,
  onLogout
}) => {
  return (
    <header className="navbar">
      <div className="brand-lockup">
        <img src={logoImage} alt="MovieScope logo" className="brand-logo-image" />
        <div>
          <p className="brand-name">MovieScope</p>
          <p className="brand-subtitle">Explore. Review. Discover.</p>
        </div>
      </div>

      <div className="nav-meta">
        <nav className="nav-actions">
          <button
            className={activeView === "browse" ? "nav-button active" : "nav-button"}
            onClick={() => onChangeView("browse")}
          >
            Home
          </button>
          <button
            className={activeView === "favourites" ? "nav-button active" : "nav-button"}
            onClick={() => onChangeView("favourites")}
          >
            Watchlist
            <span className="count-pill">{favouriteCount}</span>
          </button>
        </nav>

        {!isAuthenticated ? (
          <button className="ghost-button signin-button" onClick={onOpenAuth}>
            Sign In
          </button>
        ) : (
          <div className="account-chip">
            <div className="account-copy">
              <span className="account-label">Signed in as</span>
              <span className="account-name">{user?.name}</span>
            </div>
            <button className="ghost-button account-logout" onClick={onLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
