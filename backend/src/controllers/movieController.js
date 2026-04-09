const movieService = require("../services/movieService");

const getAllMovies = async (req, res) => {
  try {
    const movies = await movieService.fetchMovies(req.query);
    res.json({ success: true, data: movies });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getMovieById = async (req, res) => {
  try {
    const movie = await movieService.fetchMovieById(req.params.id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    res.json({ success: true, data: movie });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllMovies,
  getMovieById
};
