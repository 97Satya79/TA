const userService = require("../services/userService");

const ensureAuthorizedUser = (requestedUserId, authenticatedUserId) =>
  Number(requestedUserId) === Number(authenticatedUserId);

const getFavourites = async (req, res) => {
  try {
    if (!ensureAuthorizedUser(req.params.userId, req.user.id)) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const favourites = await userService.fetchFavourites(req.params.userId);
    res.json({ success: true, data: favourites });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const addFavourite = async (req, res) => {
  try {
    if (!ensureAuthorizedUser(req.params.userId, req.user.id)) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    await userService.addFavourite(req.params.userId, req.params.movieId);
    res.status(201).json({
      success: true,
      message: "Movie added to favourites"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const removeFavourite = async (req, res) => {
  try {
    if (!ensureAuthorizedUser(req.params.userId, req.user.id)) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    await userService.removeFavourite(req.params.userId, req.params.movieId);
    res.json({
      success: true,
      message: "Movie removed from favourites"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getWatchStatuses = async (req, res) => {
  try {
    if (!ensureAuthorizedUser(req.params.userId, req.user.id)) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const watchStatuses = await userService.fetchWatchStatuses(req.params.userId);
    res.json({ success: true, data: watchStatuses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateWatchStatus = async (req, res) => {
  try {
    if (!ensureAuthorizedUser(req.params.userId, req.user.id)) {
      return res.status(403).json({ success: false, message: "Access denied" });
    }

    const { watched, rating, review } = req.body;

    if (typeof watched !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "watched must be a boolean value"
      });
    }

    if (watched) {
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return res.status(400).json({
          success: false,
          message: "rating must be an integer from 1 to 5 when marking a movie as watched"
        });
      }

      if (typeof review !== "string" || !review.trim()) {
        return res.status(400).json({
          success: false,
          message: "review is required when marking a movie as watched"
        });
      }

      if (review.trim().length > 400) {
        return res.status(400).json({
          success: false,
          message: "review must be 400 characters or fewer"
        });
      }
    }

    await userService.upsertWatchStatus(
      req.params.userId,
      req.params.movieId,
      watched,
      watched ? rating : null,
      watched ? review.trim() : null
    );

    res.json({
      success: true,
      message: watched
        ? `Movie marked as watched with a ${rating}-star rating`
        : "Movie marked as unwatched"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getFavourites,
  addFavourite,
  removeFavourite,
  getWatchStatuses,
  updateWatchStatus
};
