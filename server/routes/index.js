const express = require("express");
const router = express.Router();

const balanceRoutes = require("./balanceRoutes");
const clientRoutes = require("./clientRoutes");
const emailRoutes = require("./emailRoutes");
const invoiceRoutes = require("./invoiceRoutes");
const paymentRoutes = require("./paymentRoutes");
const statementsRoutes = require("./statementsRoutes");
const userRoutes = require("./userRoutes");
const versionRoutes = require("./versionRoutes");

const { getCurrentUser } = require("../controllers/userController");
const { requireClientAuth } = require("../middleware/requireAdminOrClientAuth");
const setLimit = require("../utils/setLimit");
const defaultLimit = setLimit();

router.use("/balances", defaultLimit, balanceRoutes);
router.use("/clients", defaultLimit, clientRoutes);
router.use("/emails", defaultLimit, emailRoutes);
router.use("/invoices", defaultLimit, invoiceRoutes);
router.use("/payments", defaultLimit, paymentRoutes);
router.use("/statements", defaultLimit, statementsRoutes);
// The frontend checks the session on every page load, and logged-out checks fail with 401.
// Keep them on the default limiter so they can't exhaust the strict login limiter below.
router.get("/users/me", defaultLimit, requireClientAuth, getCurrentUser);
router.use("/users", setLimit(10), userRoutes);
router.use("/version", defaultLimit, versionRoutes);

module.exports = router;
