const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Intern = require('../models/Intern');

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await Intern.findOne({ email });
  if (!user) return res.status(400).json({ message: 'User not found' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: 'Wrong password' });

  const token = jwt.sign(
    { id: user._id, role: user.role, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: '2d' }
  );

  res.json({ token, role: user.role, name: user.name, id: user._id });
});

module.exports = router;