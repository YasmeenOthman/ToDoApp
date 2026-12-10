const jwt = require("jsonwebtoken");

// One error shape everywhere: { code, msg }
const fail = (res, status, code, msg) => res.status(status).json({ code, msg });

const verifyToken = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header) {
    return fail(res, 401, "NO_TOKEN", "Please log in to continue.");
  }

  const [scheme, token] = header.trim().split(/\s+/);
  if (scheme !== "Bearer" || !token) {
    return fail(res, 401, "BAD_AUTH_HEADER", "Invalid authorization header.");
  }

  if (!process.env.TOKEN_KEY) {
    // A server problem, not the user's fault. Log it, but don't leak details.
    console.error("TOKEN_KEY is not set");
    return fail(res, 500, "SERVER_CONFIG", "Server configuration error.");
  }

  try {
    const decoded = jwt.verify(token, process.env.TOKEN_KEY);
    req.user = decoded; // The decoded payload will be available in req.user
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return fail(
        res,
        401,
        "TOKEN_EXPIRED",
        "Your session has expired. Please log in again.",
      );
    }
    return fail(
      res,
      401,
      "INVALID_TOKEN",
      "Your session is invalid. Please log in again.",
    );
  }
};

module.exports = verifyToken;
