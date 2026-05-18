/**
 * Employee Controller
 * Handles all CRUD operations for employee management
 * Functions: addEmployee, getAllEmployees, searchEmployees, updateEmployee, deleteEmployee
 */
const Employee = require('../models/Employee');

/**
 * @desc    Add a new employee
 * @route   POST /api/employees
 * @access  Protected
 */
const addEmployee = async (req, res, next) => {
  try {
    const { name, email, department, skills, performanceScore, experience } = req.body;

    // Check if employee with same email already exists
    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      res.status(400);
      throw new Error('Employee with this email already exists');
    }

    const employee = await Employee.create({
      name,
      email,
      department,
      skills,
      performanceScore,
      experience,
    });

    res.status(201).json({
      success: true,
      message: 'Employee stored successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all employees
 * @route   GET /api/employees
 * @access  Protected
 */
const getAllEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.find({}).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: employees.length,
      data: employees,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Search and filter employees by department, skills, or name
 * @route   GET /api/employees/search?department=X&skill=Y&name=Z
 * @access  Protected
 */
const searchEmployees = async (req, res, next) => {
  try {
    const { department, skill, name } = req.query;
    let filter = {};

    // Filter by department (case-insensitive)
    if (department) {
      filter.department = { $regex: department, $options: 'i' };
    }

    // Filter by skill (match any skill in the array)
    if (skill) {
      filter.skills = { $regex: skill, $options: 'i' };
    }

    // Filter by name (partial match, case-insensitive)
    if (name) {
      filter.name = { $regex: name, $options: 'i' };
    }

    const employees = await Employee.find(filter).sort({ performanceScore: -1 });

    res.status(200).json({
      success: true,
      count: employees.length,
      data: employees,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an employee's details
 * @route   PUT /api/employees/:id
 * @access  Protected
 */
const updateEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      res.status(404);
      throw new Error('Employee not found');
    }

    const updatedEmployee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Updated data shown',
      data: updatedEmployee,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete an employee
 * @route   DELETE /api/employees/:id
 * @access  Protected
 */
const deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      res.status(404);
      throw new Error('Employee not found');
    }

    await Employee.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Employee removed successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addEmployee,
  getAllEmployees,
  searchEmployees,
  updateEmployee,
  deleteEmployee,
};
