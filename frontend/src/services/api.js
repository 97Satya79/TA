const API_BASE_URL = "http://localhost:5000/api";
let authToken = "";

export const setAuthToken = (token) => {
  authToken = token;
};

const buildQueryString = (params) => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.append(key, value);
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
};

const handleResponse = async (response) => {
  let payload = null;

  try {
    payload = await response.json();
  } catch (error) {
    payload = null;
  }

  if (!response.ok) {
    throw new Error(payload?.message || `Request failed with status ${response.status}`);
  }

  return payload?.data;
};

const getAuthHeaders = () => {
  if (!authToken) {
    return {};
  }

  return {
    Authorization: `Bearer ${authToken}`
  };
};

export const registerUser = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  return handleResponse(response);
};

export const isUnauthorizedError = (error) =>
  typeof error?.message === "string" &&
  (error.message.includes("401") ||
    error.message.includes("403") ||
    error.message.toLowerCase().includes("authentication") ||
    error.message.toLowerCase().includes("access denied") ||
    error.message.toLowerCase().includes("invalid or expired token"));

export const loginUser = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  return handleResponse(response);
};

export const fetchCurrentUser = async () => {
  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: getAuthHeaders()
  });

  return handleResponse(response);
};

export const fetchFavouriteMovies = async (userId) => {
  const response = await fetch(`${API_BASE_URL}/users/${userId}/favourites`, {
    headers: getAuthHeaders()
  });
  return handleResponse(response);
};

export const addFavouriteMovie = async (userId, movieId) => {
  const response = await fetch(`${API_BASE_URL}/users/${userId}/favourites/${movieId}`, {
    method: "POST",
    headers: getAuthHeaders()
  });
  return handleResponse(response);
};

export const removeFavouriteMovie = async (userId, movieId) => {
  const response = await fetch(`${API_BASE_URL}/users/${userId}/favourites/${movieId}`, {
    method: "DELETE",
    headers: getAuthHeaders()
  });
  return handleResponse(response);
};

export const fetchWatchStatuses = async (userId) => {
  const response = await fetch(`${API_BASE_URL}/users/${userId}/watch-status`, {
    headers: getAuthHeaders()
  });
  return handleResponse(response);
};

export const updateWatchStatus = async (
  userId,
  movieId,
  watched,
  rating = null,
  review = ""
) => {
  const response = await fetch(`${API_BASE_URL}/users/${userId}/watch-status/${movieId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders()
    },
    body: JSON.stringify({ watched, rating, review })
  });
  return handleResponse(response);
};
