const rateLimit = require("express-rate-limit");

/**
 * Builds a per-IP rate limiter over a 10 minute window.
 *
 * @param {number} [limit=50] requests allowed per window
 * @param {{ countSuccessful?: boolean }} [options] countSuccessful also counts 2xx responses,
 *   for endpoints that always succeed (e.g. sending emails) where only failures would never trip
 */
const setLimit = (limit, { countSuccessful = false } = {}) => {
  return rateLimit({
    windowMs: 10 * 60 * 1000,
    limit: limit || 50,
    message: {
      error: "Limit maxed out. Try again later.",
    },
    standardHeaders: false,
    legacyHeaders: false,
    ipv6Subnet: 56,
    skipSuccessfulRequests: !countSuccessful,
  });
};

module.exports = setLimit;
