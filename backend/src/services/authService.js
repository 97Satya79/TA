const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");

const createToken = (user) =>
  jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });

const registerUser = async ({ name, email, password }) => {
  const [existingUsers] = await pool.execute("SELECT id FROM users WHERE email = ?", [email]);

  if (existingUsers.length) {
    throw new Error("User already exists");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const [result] = await pool.execute(
    "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
    [name, email, passwordHash]
  );

  const user = {
    id: result.insertId,
    name,
    email
  };

  return {
    token: createToken(user),
    user
  };
};

const loginUser = async ({ email, password }) => {
  const [rows] = await pool.execute(
    "SELECT id, name, email, password_hash FROM users WHERE email = ?",
    [email]
  );

  const user = rows[0];

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const passwordMatches = await bcrypt.compare(password, user.password_hash);

  if (!passwordMatches) {
    throw new Error("Invalid email or password");
  }

  return {
    token: createToken(user),
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  };
};

const getCurrentUser = async (userId) => {
  const [rows] = await pool.execute("SELECT id, name, email, created_at FROM users WHERE id = ?", [
    userId
  ]);

  return rows[0] || null;
};

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser
};
