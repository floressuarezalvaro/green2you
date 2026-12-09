const crypto = require("crypto");

const { requireClientAuth } = require("./requireAdminOrClientAuth");

// Constant-time comparison, so response timing can't reveal the key one character at a time
const isValidApiKey = (apiKey) => {
  const expected = process.env.API_KEY;
  if (!apiKey || !expected) {
    return false;
  }
  const given = Buffer.from(apiKey);
  const wanted = Buffer.from(expected);
  return (
    given.length === wanted.length && crypto.timingSafeEqual(given, wanted)
  );
};

const requireAPIKeyOrAuth = (req, res, next) => {
  const apiKey = req.headers["x-api-key"];

  if (isValidApiKey(apiKey)) {
    next();
  } else {
    requireClientAuth(req, res, next);
  }
};

module.exports = requireAPIKeyOrAuth;
