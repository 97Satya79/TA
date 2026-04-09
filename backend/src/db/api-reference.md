# MovieScope API Reference

## Authentication

### `POST /api/auth/register`

Request body:

```json
{
  "name": "Kritika",
  "email": "kritika@example.com",
  "password": "123456"
}
```

### `POST /api/auth/login`

Request body:

```json
{
  "email": "kritika@example.com",
  "password": "123456"
}
```

### `GET /api/auth/me`

Requires a bearer token in the `Authorization` header.

## Movies

### `GET /api/movies`

Optional query parameters:

- `search`
- `genre`
- `sortBy`
- `order`

Example:

```http
GET /api/movies?search=inter&genre=Sci-Fi&sortBy=rating&order=desc
```

### `GET /api/movies/:id`

Returns a single movie by ID.

## Favourites

### `GET /api/users/:userId/favourites`

Returns all favourite movies for a user.
Requires authentication.

### `POST /api/users/:userId/favourites/:movieId`

Adds a movie to favourites.
Requires authentication.

### `DELETE /api/users/:userId/favourites/:movieId`

Removes a movie from favourites.
Requires authentication.

## Watch Status

### `GET /api/users/:userId/watch-status`

Returns watched/unwatched states for a user.
Requires authentication.

### `PUT /api/users/:userId/watch-status/:movieId`

Request body:

```json
{
  "watched": true
}
```

This updates the watched/unwatched status for one movie.
Requires authentication.
