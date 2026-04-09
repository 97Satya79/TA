const express = require("express");
const { authenticateUser } = require("../middleware/authMiddleware");
const {
  getFavourites,
  addFavourite,
  removeFavourite,
  getWatchStatuses,
  updateWatchStatus
} = require("../controllers/userController");

const router = express.Router();

router.use(authenticateUser);

router.get("/:userId/favourites", getFavourites);
router.post("/:userId/favourites/:movieId", addFavourite);
router.delete("/:userId/favourites/:movieId", removeFavourite);

router.get("/:userId/watch-status", getWatchStatuses);
router.put("/:userId/watch-status/:movieId", updateWatchStatus);

module.exports = router;
