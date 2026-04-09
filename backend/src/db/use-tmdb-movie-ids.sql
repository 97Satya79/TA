USE moviescope_db;

ALTER TABLE user_favourites
DROP FOREIGN KEY fk_favourites_movie;

ALTER TABLE user_watch_status
DROP FOREIGN KEY fk_watch_movie;
