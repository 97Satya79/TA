const authService = require("../services/authService");

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required"
      });
    }

    const result = await authService.registerUser({ name, email, password });
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    const statusCode = error.message === "User already exists" ? 409 : 500;
    res.status(statusCode).json({ success: false, message: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const result = await authService.loginUser({ email, password });
    res.json({ success: true, data: result });
  } catch (error) {
    const statusCode = error.message === "Invalid email or password" ? 401 : 500;
    res.status(statusCode).json({ success: false, message: error.message });
  }
};

const getCurrentUser = async (req, res) => {
  try {
    const user = await authService.getCurrentUser(req.user.id);
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser
};
