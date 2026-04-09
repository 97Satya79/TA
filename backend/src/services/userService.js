const pool = require("../config/db");

const fetchFavourites = async (userId) => {
  const [rows] = await pool.execute(
    `
      SELECT uf.movie_id, uf.created_at
      FROM user_favourites uf
      WHERE uf.user_id = ?
      ORDER BY uf.created_at DESC
    `,
    [userId]
  );

  return rows;
};

const addFavourite = async (userId, movieId) => {
  await pool.execute(
    `
      INSERT INTO user_favourites (user_id, movie_id)
      VALUES (?, ?)
      ON DUPLICATE KEY UPDATE created_at = CURRENT_TIMESTAMP
    `,
    [userId, movieId]
  );
};

const removeFavourite = async (userId, movieId) => {
  await pool.execute(
    "DELETE FROM user_favourites WHERE user_id = ? AND movie_id = ?",
    [userId, movieId]
  );
};

const fetchWatchStatuses = async (userId) => {
  const [rows] = await pool.execute(
    `
      SELECT movie_id, watched, user_rating, review_text, updated_at
      FROM user_watch_status
      WHERE user_id = ?
      ORDER BY updated_at DESC
    `,
    [userId]
  );

  return rows;
};

const upsertWatchStatus = async (userId, movieId, watched, userRating, reviewText) => {
  await pool.execute(
    `
      INSERT INTO user_watch_status (user_id, movie_id, watched, user_rating, review_text)
      VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        watched = VALUES(watched),
        user_rating = VALUES(user_rating),
        review_text = VALUES(review_text),
        updated_at = CURRENT_TIMESTAMP
    `,
    [userId, movieId, watched ? 1 : 0, watched ? userRating : null, watched ? reviewText : null]
  );
};

module.exports = {
  fetchFavourites,
  addFavourite,
  removeFavourite,
  fetchWatchStatuses,
  upsertWatchStatus
};
