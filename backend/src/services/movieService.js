const pool = require("../config/db");

const buildMovieQuery = (filters) => {
  let sql = "SELECT * FROM movies WHERE 1=1";
  const values = [];

  if (filters.search) {
    sql += " AND title LIKE ?";
    values.push(`%${filters.search}%`);
  }

  if (filters.genre) {
    sql += " AND genre = ?";
    values.push(filters.genre);
  }

  const allowedSortFields = ["rating", "release_year", "title"];
  const sortBy = allowedSortFields.includes(filters.sortBy)
    ? filters.sortBy
    : "title";
  const order = filters.order === "desc" ? "DESC" : "ASC";

  sql += ` ORDER BY ${sortBy} ${order}`;

  return { sql, values };
};

const fetchMovies = async (filters) => {
  const { sql, values } = buildMovieQuery(filters);
  const [rows] = await pool.execute(sql, values);
  return rows;
};

const fetchMovieById = async (id) => {
  const [rows] = await pool.execute("SELECT * FROM movies WHERE id = ?", [id]);
  return rows[0] || null;
};

module.exports = {
  fetchMovies,
  fetchMovieById
};
