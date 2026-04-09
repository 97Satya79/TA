USE moviescope_db;

ALTER TABLE user_watch_status
ADD COLUMN user_rating TINYINT NULL;
