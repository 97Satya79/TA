USE moviescope_db;

INSERT INTO movies (title, genre, rating, release_year, poster_url, description)
SELECT
  'The Amazing Spider-Man',
  'Action',
  6.9,
  2012,
  'https://example.com/amazing-spiderman.jpg',
  'Peter Parker uncovers secrets about his parents while balancing teenage life and his emerging powers as Spider-Man.'
WHERE NOT EXISTS (SELECT 1 FROM movies WHERE title = 'The Amazing Spider-Man');

INSERT INTO movies (title, genre, rating, release_year, poster_url, description)
SELECT
  'Spider-Man: Into the Spider-Verse',
  'Animation',
  8.4,
  2018,
  'https://example.com/spider-verse.jpg',
  'Miles Morales becomes Spider-Man and teams up with alternate Spider-People to save New York City.'
WHERE NOT EXISTS (SELECT 1 FROM movies WHERE title = 'Spider-Man: Into the Spider-Verse');

INSERT INTO movies (title, genre, rating, release_year, poster_url, description)
SELECT
  'Oppenheimer',
  'Biography',
  8.3,
  2023,
  'https://example.com/oppenheimer.jpg',
  'The story of J. Robert Oppenheimer follows the triumph and moral weight behind the creation of the atomic bomb.'
WHERE NOT EXISTS (SELECT 1 FROM movies WHERE title = 'Oppenheimer');

INSERT INTO movies (title, genre, rating, release_year, poster_url, description)
SELECT
  'Dune',
  'Sci-Fi',
  8.0,
  2021,
  'https://example.com/dune.jpg',
  'Paul Atreides is thrust into a conflict on Arrakis, a desert planet whose rare resource shapes the fate of the universe.'
WHERE NOT EXISTS (SELECT 1 FROM movies WHERE title = 'Dune');

INSERT INTO movies (title, genre, rating, release_year, poster_url, description)
SELECT
  'Whiplash',
  'Drama',
  8.5,
  2014,
  'https://example.com/whiplash.jpg',
  'An ambitious young drummer enters a brutal conservatory where a demanding instructor pushes him to the limit.'
WHERE NOT EXISTS (SELECT 1 FROM movies WHERE title = 'Whiplash');

INSERT INTO movies (title, genre, rating, release_year, poster_url, description)
SELECT
  'The Prestige',
  'Mystery',
  8.5,
  2006,
  'https://example.com/prestige.jpg',
  'Two rival magicians become obsessed with defeating each other through ever more dangerous illusions.'
WHERE NOT EXISTS (SELECT 1 FROM movies WHERE title = 'The Prestige');

INSERT INTO movies (title, genre, rating, release_year, poster_url, description)
SELECT
  'Avatar',
  'Adventure',
  7.9,
  2009,
  'https://example.com/avatar.jpg',
  'A paraplegic marine enters the world of Pandora and becomes torn between military orders and protecting its people.'
WHERE NOT EXISTS (SELECT 1 FROM movies WHERE title = 'Avatar');

INSERT INTO movies (title, genre, rating, release_year, poster_url, description)
SELECT
  'Joker',
  'Crime',
  8.4,
  2019,
  'https://example.com/joker.jpg',
  'Arthur Fleck struggles with isolation and rejection as he slowly transforms into Gotham''s infamous Joker.'
WHERE NOT EXISTS (SELECT 1 FROM movies WHERE title = 'Joker');

INSERT INTO movies (title, genre, rating, release_year, poster_url, description)
SELECT
  'Your Name',
  'Animation',
  8.4,
  2016,
  'https://example.com/your-name.jpg',
  'Two teenagers mysteriously begin switching bodies and develop a bond that transcends distance and time.'
WHERE NOT EXISTS (SELECT 1 FROM movies WHERE title = 'Your Name');

INSERT INTO movies (title, genre, rating, release_year, poster_url, description)
SELECT
  'Tenet',
  'Sci-Fi',
  7.3,
  2020,
  'https://example.com/tenet.jpg',
  'A secret agent manipulates time inversion while trying to stop a threat that could end the world.'
WHERE NOT EXISTS (SELECT 1 FROM movies WHERE title = 'Tenet');
