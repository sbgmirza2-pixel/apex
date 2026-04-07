const asyncHandler = require('express-async-handler');
const Attendance = require('../models/Attendance');

const markAttendance = asyncHandler(async (req, res) => {
  const { studentId, date, status } = req.body;
  
  const parsedDate = new Date(date);
  parsedDate.setHours(0, 0, 0, 0); // Midnight UTC for clean tracking

  let attendance = await Attendance.findOne({ studentId, date: parsedDate });

  if (attendance) {
    attendance.status = status;
    await attendance.save();
  } else {
    attendance = await Attendance.create({ studentId, date: parsedDate, status });
  }

  res.json(attendance);
});

const getAttendance = asyncHandler(async (req, res) => {
  const { date } = req.query;
  const filter = {};
  
  if (date) {
    const parsedDate = new Date(date);
    parsedDate.setHours(0, 0, 0, 0);
    filter.date = parsedDate;
  }

  const records = await Attendance.find(filter).populate('studentId', 'name className');
  res.json(records);
});

module.exports = { markAttendance, getAttendance };
