/**
 * Employee Routes
 * Defines REST API endpoints for employee CRUD operations
 * All routes are protected by JWT authentication
 */
const express = require('express');
const router = express.Router();
const {
  addEmployee,
  getAllEmployees,
  searchEmployees,
  updateEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/employees/search
// @desc    Search employees by department, skill, or name
// @access  Protected
router.get('/search', protect, searchEmployees);

// @route   GET /api/employees
// @desc    Get all employees
// @access  Protected
router.get('/', protect, getAllEmployees);

// @route   POST /api/employees
// @desc    Add a new employee
// @access  Protected
router.post('/', protect, addEmployee);

// @route   PUT /api/employees/:id
// @desc    Update employee details
// @access  Protected
router.put('/:id', protect, updateEmployee);

// @route   DELETE /api/employees/:id
// @desc    Delete an employee
// @access  Protected
router.delete('/:id', protect, deleteEmployee);

module.exports = router;
