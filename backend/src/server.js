const dotenv = require("dotenv");
const app = require("./app");
const { ensureTmdbCompatibility } = require("./db/ensureTmdbCompatibility");

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    const compatibilityResult = await ensureTmdbCompatibility();

    if (compatibilityResult.droppedFavouritesKey || compatibilityResult.droppedWatchKey) {
      console.log("Updated database relations for TMDB movie IDs.");
    }

    app.listen(PORT, () => {
      console.log(`MovieScope server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server failed to start:", error.message);
    process.exit(1);
  }
};

startServer();
