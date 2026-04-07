const asyncHandler = require('express-async-handler');
const FeeRecord = require('../models/FeeRecord');
const Student = require('../models/Student');

const generateMonthlyFees = asyncHandler(async (req, res) => {
  const { month, year } = req.body;
  
  if (!month || !year) {
    res.status(400);
    throw new Error('Month and Year are required');
  }

  const activeStudents = await Student.find({ isActive: true });
  let generatedCount = 0;

  for (const student of activeStudents) {
    const existingRecord = await FeeRecord.findOne({
      studentId: student._id,
      month,
      year
    });

    if (!existingRecord) {
      await FeeRecord.create({
        studentId: student._id,
        month,
        year,
        amount: student.monthlyFee,
        status: 'Unpaid'
      });
      generatedCount++;
    }
  }

  res.status(200).json({ message: `Successfully generated ${generatedCount} fee records for ${month}/${year}` });
});

const getFees = asyncHandler(async (req, res) => {
  const { month, year } = req.query;
  const filter = {};
  if (month) filter.month = Number(month);
  if (year) filter.year = Number(year);

  const fees = await FeeRecord.find(filter).populate('studentId', 'name className phone');
  res.json(fees);
});

const toggleFeeStatus = asyncHandler(async (req, res) => {
  const fee = await FeeRecord.findById(req.params.id);

  if (fee) {
    fee.status = fee.status === 'Paid' ? 'Unpaid' : 'Paid';
    if (fee.status === 'Paid') {
      fee.paidAt = new Date();
    } else {
      fee.paidAt = undefined;
    }
    const updatedFee = await fee.save();
    res.json(updatedFee);
  } else {
    res.status(404);
    throw new Error('Fee record not found');
  }
});

const getDashboardStats = asyncHandler(async (req, res) => {
  const totalFeesRecord = await FeeRecord.aggregate([
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);
  
  const collectedRecord = await FeeRecord.aggregate([
    { $match: { status: 'Paid' } },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);

  const pendingRecord = await FeeRecord.aggregate([
    { $match: { status: 'Unpaid' } },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);

  const total = totalFeesRecord[0] ? totalFeesRecord[0].total : 0;
  const collected = collectedRecord[0] ? collectedRecord[0].total : 0;
  const pending = pendingRecord[0] ? pendingRecord[0].total : 0;

  res.json({ total, collected, pending });
});

module.exports = { generateMonthlyFees, getFees, toggleFeeStatus, getDashboardStats };
