const express = require('express');
const router = express.Router();
const Applicant = require('../models/Applicant');

// Create applicant
router.post('/', async (req, res) => {
  try {
    const applicant = new Applicant(req.body);
    await applicant.save();
    res.status(201).json(applicant);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// List applicants
router.get('/', async (req, res) => {
  try {
    const list = await Applicant.find().sort('-createdAt');
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
