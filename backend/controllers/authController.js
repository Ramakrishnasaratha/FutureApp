const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { COOKIE_NAME, getJwtSecret } = require("../middleware/authMiddleware");

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildCookieOptions(rememberMe) {
  const isProd = process.env.NODE_ENV === "production";
  const options = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
  };

  if (rememberMe) {
    options.maxAge = 7 * 24 * 60 * 60 * 1000; // 7 days
  }

  return options;
}

function formatUser(user) {
  return {
    id: user._id,
    username: user.username,
    createdAt: user.createdAt,
  };
}

/**
 * POST /api/auth/signup
 */
async function signup(req, res) {
  try {
    const username = typeof req.body.username === "string" ? req.body.username.trim() : "";
    const password = typeof req.body.password === "string" ? req.body.password : "";
    const confirmPassword =
      typeof req.body.confirmPassword === "string" ? req.body.confirmPassword : "";

    if (!username || !password || !confirmPassword) {
      return res.status(400).json({ ok: false, message: "All fields are required." });
    }

    if (username.length < 3 || username.length > 32) {
      return res.status(400).json({
        ok: false,
        message: "Username must be between 3 and 32 characters.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        ok: false,
        message: "Password must be at least 6 characters long.",
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ ok: false, message: "Passwords do not match." });
    }

    const existingUser = await User.findOne({
      username: new RegExp(`^${escapeRegex(username)}$`, "i"),
    });

    if (existingUser) {
      return res.status(409).json({
        ok: false,
        message: "That username is already taken. Please choose another.",
      });
    }

    const user = await User.create({ username, password });

    return res.status(201).json({
      ok: true,
      message: "Account created successfully! Redirecting to login...",
      user: formatUser(user),
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        ok: false,
        message: "That username is already taken. Please choose another.",
      });
    }
    console.error("Signup error:", error);
    return res.status(500).json({
      ok: false,
      message: "Unable to create account right now. Please try again.",
    });
  }
}

/**
 * POST /api/auth/login
 */
async function login(req, res) {
  try {
    const username = typeof req.body.username === "string" ? req.body.username.trim() : "";
    const password = typeof req.body.password === "string" ? req.body.password : "";
    const rememberMe = Boolean(req.body.rememberMe);

    if (!username || !password) {
      return res.status(400).json({
        ok: false,
        message: "Please enter both username and password.",
      });
    }

    const user = await User.findOne({
      username: new RegExp(`^${escapeRegex(username)}$`, "i"),
    });

    if (!user) {
      return res.status(401).json({
        ok: false,
        message: "Invalid username or password.",
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        ok: false,
        message: "Invalid username or password.",
      });
    }

    const token = jwt.sign(
      { userId: user._id.toString(), rememberMe },
      getJwtSecret(),
      { expiresIn: rememberMe ? "7d" : "1d" }
    );

    res.cookie(COOKIE_NAME, token, buildCookieOptions(rememberMe));

    return res.status(200).json({
      ok: true,
      message: "Login successful! Redirecting to dashboard...",
      user: formatUser(user),
      rememberMe,
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      ok: false,
      message: "Unable to sign in right now. Please try again.",
    });
  }
}

/**
 * POST /api/auth/logout
 */
function logout(req, res) {
  const isProd = process.env.NODE_ENV === "production";
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
  });

  return res.status(200).json({
    ok: true,
    message: "Logged out successfully.",
  });
}

/**
 * GET /api/auth/me
 */
function getMe(req, res) {
  return res.status(200).json({
    ok: true,
    user: formatUser(req.user),
    rememberMe: Boolean(req.authMeta?.rememberMe),
  });
}

module.exports = {
  signup,
  login,
  logout,
  getMe,
};
