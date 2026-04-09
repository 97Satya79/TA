USE moviescope_db;

INSERT INTO users (name, email, password_hash)
VALUES
  (
    'Demo User',
    'demo@moviescope.com',
    '$2a$10$7EqJtq98hPqEX7fNZaFWoOHiR1P9m0j2f9mM6fTnGooy2cuglRezK'
  )
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  password_hash = VALUES(password_hash);

INSERT INTO movies (title, genre, rating, release_year, poster_url, description)
VALUES
  (
    'Inception',
    'Sci-Fi',
    8.8,
    2010,
    'https://example.com/inception.jpg',
    'A skilled thief enters dreams to steal secrets but is assigned a dangerous mission to plant an idea.'
  ),
  (
    'Interstellar',
    'Sci-Fi',
    8.7,
    2014,
    'https://example.com/interstellar.jpg',
    'A team of explorers travels through a wormhole in space in an attempt to save humanity.'
  ),
  (
    'The Dark Knight',
    'Action',
    9.0,
    2008,
    'https://example.com/dark-knight.jpg',
    'Batman faces the Joker, a criminal mastermind who pushes Gotham into chaos.'
  ),
  (
    'La La Land',
    'Romance',
    8.0,
    2016,
    'https://example.com/la-la-land.jpg',
    'A musician and an aspiring actress fall in love while chasing their dreams in Los Angeles.'
  ),
  (
    'Parasite',
    'Thriller',
    8.5,
    2019,
    'https://example.com/parasite.jpg',
    'A poor family gradually infiltrates a wealthy household, leading to unexpected consequences.'
  ),
  (
    'The Amazing Spider-Man',
    'Action',
    6.9,
    2012,
    'https://example.com/amazing-spiderman.jpg',
    'Peter Parker uncovers secrets about his parents while balancing teenage life and his emerging powers as Spider-Man.'
  ),
  (
    'Spider-Man: Into the Spider-Verse',
    'Animation',
    8.4,
    2018,
    'https://example.com/spider-verse.jpg',
    'Miles Morales becomes Spider-Man and teams up with alternate Spider-People to save New York City.'
  ),
  (
    'Oppenheimer',
    'Biography',
    8.3,
    2023,
    'https://example.com/oppenheimer.jpg',
    'The story of J. Robert Oppenheimer follows the triumph and moral weight behind the creation of the atomic bomb.'
  ),
  (
    'Dune',
    'Sci-Fi',
    8.0,
    2021,
    'https://example.com/dune.jpg',
    'Paul Atreides is thrust into a conflict on Arrakis, a desert planet whose rare resource shapes the fate of the universe.'
  ),
  (
    'Whiplash',
    'Drama',
    8.5,
    2014,
    'https://example.com/whiplash.jpg',
    'An ambitious young drummer enters a brutal conservatory where a demanding instructor pushes him to the limit.'
  ),
  (
    'The Prestige',
    'Mystery',
    8.5,
    2006,
    'https://example.com/prestige.jpg',
    'Two rival magicians become obsessed with defeating each other through ever more dangerous illusions.'
  ),
  (
    'Avatar',
    'Adventure',
    7.9,
    2009,
    'https://example.com/avatar.jpg',
    'A paraplegic marine enters the world of Pandora and becomes torn between military orders and protecting its people.'
  ),
  (
    'Joker',
    'Crime',
    8.4,
    2019,
    'https://example.com/joker.jpg',
    'Arthur Fleck struggles with isolation and rejection as he slowly transforms into Gotham''s infamous Joker.'
  ),
  (
    'Your Name',
    'Animation',
    8.4,
    2016,
    'https://example.com/your-name.jpg',
    'Two teenagers mysteriously begin switching bodies and develop a bond that transcends distance and time.'
  ),
  (
    'Tenet',
    'Sci-Fi',
    7.3,
    2020,
    'https://example.com/tenet.jpg',
    'A secret agent manipulates time inversion while trying to stop a threat that could end the world.'
  );
