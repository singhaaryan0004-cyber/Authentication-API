const express = require("express");
const router = express.Router();

const {
  signup,
  signin,
  profile,
  adminDashboard,
  forgotPassword,
  resetPassword,
  changePassword,
} = require("../controllers/authControllers");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// ==================== Public Routes ====================
router.post("/signup", signup);
router.post("/signin", signin);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

// ==================== Protected Routes ====================
router.get("/profile", authMiddleware, profile);
router.put("/change-password", authMiddleware, changePassword);

// ==================== Admin Routes ====================
router.get("/admin", authMiddleware, roleMiddleware("admin"), adminDashboard);

module.exports = router;
