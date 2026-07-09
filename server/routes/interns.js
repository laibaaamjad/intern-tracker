const router = require('express').Router();
const bcrypt = require('bcryptjs');
const Intern = require('../models/Intern');
const { verifyToken, isAdmin } = require('../middleware/auth');

// admin onboards a new intern
router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const { name, email, password, domain } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const intern = new Intern({ name, email, password: hashed, domain, role: 'intern' });
    await intern.save();
    res.json({ message: 'Intern added', intern: { name: intern.name, email: intern.email } });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', verifyToken, isAdmin, async (req, res) => {
  const interns = await Intern.find({ role: 'intern' }).select('-password');
  res.json(interns);
});

router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  await Intern.findByIdAndDelete(req.params.id);
  res.json({ message: 'Intern removed' });
});

module.exports = router;