const pool = require("../config/db");

const dropForeignKeyIfPresent = async (tableName, constraintName) => {
  const [rows] = await pool.execute(
    `
      SELECT CONSTRAINT_NAME
      FROM information_schema.KEY_COLUMN_USAGE
      WHERE TABLE_SCHEMA = DATABASE()
        AND TABLE_NAME = ?
        AND CONSTRAINT_NAME = ?
        AND REFERENCED_TABLE_NAME IS NOT NULL
    `,
    [tableName, constraintName]
  );

  if (!rows.length) {
    return false;
  }

  await pool.execute(`ALTER TABLE ${tableName} DROP FOREIGN KEY ${constraintName}`);
  return true;
};

const ensureTmdbCompatibility = async () => {
  const droppedFavouritesKey = await dropForeignKeyIfPresent(
    "user_favourites",
    "fk_favourites_movie"
  );
  const droppedWatchKey = await dropForeignKeyIfPresent(
    "user_watch_status",
    "fk_watch_movie"
  );

  return {
    droppedFavouritesKey,
    droppedWatchKey
  };
};

module.exports = {
  ensureTmdbCompatibility
};
