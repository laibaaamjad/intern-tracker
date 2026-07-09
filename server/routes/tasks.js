const router = require('express').Router();
const Task = require('../models/Task');
const { verifyToken, isAdmin } = require('../middleware/auth');

// admin assigns a task
router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const task = new Task(req.body);
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// admin sees everything
router.get('/', verifyToken, isAdmin, async (req, res) => {
  const tasks = await Task.find().populate('assignedTo', 'name email');
  res.json(tasks);
});

// intern sees their own tasks
router.get('/my', verifyToken, async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.user.id });
  res.json(tasks);
});

// intern updates status / submits work
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.assignedTo.toString() !== req.user.id) return res.status(403).json({ message: 'Not your task' });

    task.status = req.body.status || task.status;
    task.submissionLink = req.body.submissionLink || task.submissionLink;
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// admin gives feedback
router.put('/:id/feedback', verifyToken, isAdmin, async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, { feedback: req.body.feedback }, { new: true });
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;