# MovieScope Backend Foundation

This workspace contains a clean backend starter for the `MovieScope` project.

## Included

- MySQL schema for movies, users, favourites, and watched tracking
- Seed data for sample movies
- Express.js API structure
- JWT-based login and registration flow
- REST endpoints for favourites and watched/unwatched updates
- Project notes you can use in your viva

## Suggested Project Structure

```text
MovieScope/
|-- backend/
|   |-- src/
|   |   |-- config/
|   |   |-- controllers/
|   |   |-- db/
|   |   |-- middleware/
|   |   |-- routes/
|   |   |-- services/
|   |   |-- app.js
|   |   `-- server.js
|   |-- .env.example
|   `-- package.json
`-- frontend/
```

## How Data Works

- `movies` stores the core movie catalog
- `users` stores user records
- `user_favourites` stores which user favourited which movie
- `user_watch_status` stores watched/unwatched state per user and movie

This design keeps the movie catalog separate from user-specific actions, which is cleaner and more scalable.

## Main API Endpoints

- `GET /api/movies`
- `GET /api/movies/:id`
- `GET /api/movies?search=batman&genre=Action&sortBy=rating&order=desc`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/users/:userId/favourites`
- `POST /api/users/:userId/favourites/:movieId`
- `DELETE /api/users/:userId/favourites/:movieId`
- `GET /api/users/:userId/watch-status`
- `PUT /api/users/:userId/watch-status/:movieId`

## Quick Viva Notes

- SQL is used to persist favourites and watched/unwatched tracking across sessions.
- Authentication is handled with hashed passwords and JWT tokens.
- User-specific actions are stored in junction tables instead of being hardcoded into the movie table.
- The backend follows a modular structure using routes, controllers, and services.
- The API is RESTful, making frontend integration easier with React.
