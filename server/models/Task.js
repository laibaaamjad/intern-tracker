const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'Intern', required: true },
  deadline: Date,
  status: { type: String, enum: ['pending', 'in-progress', 'completed'], default: 'pending' },
  submissionLink: String,
  feedback: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Task', taskSchema);