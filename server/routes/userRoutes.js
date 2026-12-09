const express = require("express");

const { requireAdminAuth } = require("../middleware/requireAdminOrClientAuth");

const {
  loginUser,
  signUpUser,
  signUpClient,
  getAllUsers,
  getUser,
  deleteUser,
  updateUser,
  resetPassword,
  forgotPassword,
  resetPasswordWithToken,
  logoutUser,
} = require("../controllers/userController");

const setLimit = require("../utils/setLimit");

// Each request sends an email and always returns 200, so count every request
const forgotPasswordLimit = setLimit(5, { countSuccessful: true });

const router = express.Router();

router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.post("/forgotpassword", forgotPasswordLimit, forgotPassword);
router.post("/resetpassword/:token", resetPasswordWithToken);
router.post("/resetpassword", resetPassword);

router.use(requireAdminAuth);

router.post("/signup", signUpUser);
router.post("/signup-client", signUpClient);
router.get("/", getAllUsers);
router.get("/:id", getUser);
router.delete("/:id", deleteUser);
router.put("/:id", updateUser);

module.exports = router;
