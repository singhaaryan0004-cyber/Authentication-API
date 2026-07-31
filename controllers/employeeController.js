const Employee = require("../models/Employee");
const asyncHandler = require("../utils/asyncHandler");

// Create Employee
const createEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.create(req.body);

  res.status(201).json({
    success: true,
    message: "Employee created successfully",
    employee,
  });
});

// Get All Employees
const getEmployees = asyncHandler(async (req, res) => {
  const employees = await Employee.find();

  res.status(200).json({
    success: true,
    count: employees.length,
    employees,
  });
});

// Get Single Employee
const getEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    const error = new Error("Employee not found");
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    success: true,
    employee,
  });
});

// Update Employee
const updateEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!employee) {
    const error = new Error("Employee not found");
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    success: true,
    message: "Employee updated successfully",
    employee,
  });
});

// Delete Employee
const deleteEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findByIdAndDelete(req.params.id);

  if (!employee) {
    const error = new Error("Employee not found");
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    success: true,
    message: "Employee deleted successfully",
  });
});

module.exports = {
  createEmployee,
  getEmployees,
  getEmployee,
  updateEmployee,
  deleteEmployee,
};
