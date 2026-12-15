const jwt = require("jsonwebtoken");
const User = require("../models/User");

const COOKIE_NAME = "futureapp_token";

function getJwtSecret() {
  return process.env.JWT_SECRET || "futureapp_dev_secret_change_me";
}

/**
 * Verify JWT from HttpOnly cookie and attach sanitized user to req.user.
 */
async function protect(req, res, next) {
  try {
    const token = req.cookies?.[COOKIE_NAME];

    if (!token) {
      return res.status(401).json({
        ok: false,
        message: "Authentication required. Please sign in.",
      });
    }

    const decoded = jwt.verify(token, getJwtSecret());
    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return res.status(401).json({
        ok: false,
        message: "Session is no longer valid. Please sign in again.",
      });
    }

    req.user = user;
    req.authMeta = {
      rememberMe: Boolean(decoded.rememberMe),
    };
    return next();
  } catch (error) {
    return res.status(401).json({
      ok: false,
      message: "Invalid or expired session. Please sign in again.",
    });
  }
}

module.exports = {
  protect,
  COOKIE_NAME,
  getJwtSecret,
};
