const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const Intern = require('./models/Intern');

console.log(process.env.MONGO_URI);
mongoose.connect(process.env.MONGO_URI).then(async () => {
  const hashed = await bcrypt.hash('admin123', 10);
  await Intern.create({ name: 'Admin', email: 'admin@test.com', password: hashed, role: 'admin' });
  console.log('Admin created');
  process.exit();
});