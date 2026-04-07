const asyncHandler = require('express-async-handler');
const Student = require('../models/Student');

// @desc    Get all students
// @route   GET /api/students
// @access  Public
const getStudents = asyncHandler(async (req, res) => {
  const students = await Student.find({});
  res.json(students);
});

// @desc    Create a student
// @route   POST /api/students
// @access  Public
const createStudent = asyncHandler(async (req, res) => {
  const { name, className, phone, monthlyFee } = req.body;

  const student = new Student({
    name,
    className,
    phone,
    monthlyFee
  });

  const createdStudent = await student.save();
  res.status(201).json(createdStudent);
});

// @desc    Update a student
// @route   PUT /api/students/:id
// @access  Public
const updateStudent = asyncHandler(async (req, res) => {
  const { name, className, phone, monthlyFee, isActive } = req.body;

  const student = await Student.findById(req.params.id);

  if (student) {
    student.name = name || student.name;
    student.className = className || student.className;
    student.phone = phone || student.phone;
    student.monthlyFee = monthlyFee || student.monthlyFee;
    if (isActive !== undefined) student.isActive = isActive;

    const updatedStudent = await student.save();
    res.json(updatedStudent);
  } else {
    res.status(404);
    throw new Error('Student not found');
  }
});

// @desc    Delete a student
// @route   DELETE /api/students/:id
// @access  Public
const deleteStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);

  if (student) {
    await student.deleteOne();
    res.json({ message: 'Student removed' });
  } else {
    res.status(404);
    throw new Error('Student not found');
  }
});

module.exports = { getStudents, createStudent, updateStudent, deleteStudent };
