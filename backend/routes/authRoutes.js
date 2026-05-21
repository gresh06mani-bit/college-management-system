const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, branch, year } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = new Student({
      name,
      email,
      password: hashedPassword,
      branch,
      year
    });

    await student.save();

    res.json({ message: 'Student Registered' });

  } catch (error) {
    res.status(500).json(error);
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email });

    if (!student)
      return res.status(400).json({ message: 'User not found' });

    const isMatch = await bcrypt.compare(password, student.password);

    if (!isMatch)
      return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: student._id },
      process.env.JWT_SECRET
    );

    res.json({ token, student });

  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;