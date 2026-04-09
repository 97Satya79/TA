const Controls = ({
  search,
  onSearchChange,
  genre,
  onGenreChange,
  genres,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange
}) => {
  return (
    <section className="controls-panel">
      <div className="controls-copy">
        <p className="eyebrow">Browse Library</p>
        <h2>Search and filter titles</h2>
      </div>

      <div className="field-group field-grow">
        <label htmlFor="search">Search</label>
        <input
          id="search"
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search movies by title..."
        />
      </div>

      <div className="field-group compact-field">
        <label htmlFor="genre">Genre</label>
        <select
          id="genre"
          value={genre}
          onChange={(event) => onGenreChange(event.target.value)}
        >
          {genres.map((genreOption) => (
            <option key={genreOption} value={genreOption}>
              {genreOption}
            </option>
          ))}
        </select>
      </div>

      <div className="field-group compact-field">
        <label htmlFor="sortBy">Sort By</label>
        <select
          id="sortBy"
          value={sortBy}
          onChange={(event) => onSortByChange(event.target.value)}
        >
          <option value="title">Title</option>
          <option value="rating">Rating</option>
          <option value="release_year">Release Year</option>
        </select>
      </div>

      <div className="field-group compact-field">
        <label htmlFor="sortOrder">Order</label>
        <select
          id="sortOrder"
          value={sortOrder}
          onChange={(event) => onSortOrderChange(event.target.value)}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>
    </section>
  );
};

export default Controls;
