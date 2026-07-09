const mongoose = require('mongoose');

const internSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'intern'], default: 'intern' },
  domain: { type: String }, // e.g. "Web Dev", "App Dev"
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Intern', internSchema);