const express = require("express");
const router = express.Router();

const {
  createEmployee,
  getEmployees,
  getEmployee,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");

const authMiddleware = require("../middleware/authMiddleware");

// Create Employee
router.post("/", authMiddleware, createEmployee);

// Get All Employees
router.get("/", authMiddleware, getEmployees);

// Get Single Employee
router.get("/:id", authMiddleware, getEmployee);

// Update Employee
router.put("/:id", authMiddleware, updateEmployee);

// Delete Employee
router.delete("/:id", authMiddleware, deleteEmployee);

module.exports = router;
