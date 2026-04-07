const mongoose = require('mongoose');

const feeRecordSchema = mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  month: { type: Number, required: true }, // 1-12
  year: { type: Number, required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['Paid', 'Unpaid'], default: 'Unpaid' },
  paidAt: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('FeeRecord', feeRecordSchema);
