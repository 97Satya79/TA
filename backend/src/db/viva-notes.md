# Viva Notes

## Why separate tables for favourites and watched status?

Because favourites and watch state belong to a specific user, not to the movie itself. If these fields were stored directly in the `movies` table, every user would overwrite the same values.

## Why use SQL here?

SQL provides persistent, structured storage and makes it easy to query user-specific data such as:

- favourite movies of a user
- watched movies of a user
- unwatched movies of a user

## Relationship Summary

- One user can favourite many movies
- One movie can be favourited by many users
- One user can track watched/unwatched for many movies
- One movie can have watched/unwatched states for many users

That is why junction tables are used.

## How is login implemented?

- Passwords are not stored in plain text.
- They are hashed before saving into MySQL.
- After login, the backend generates a JWT token.
- The frontend sends that token for protected routes such as favourites and watched status.
