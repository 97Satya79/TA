USE moviescope_db;

ALTER TABLE user_watch_status
ADD COLUMN review_text TEXT NULL;
