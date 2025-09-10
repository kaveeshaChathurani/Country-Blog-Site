const express = require('express');
const router = express.Router();
const authService = require('../services/authService');

// Register
router.post('/register', (req, res) => {
  const { email, password } = req.body;
  authService.registerUser(email, password, (err, userId) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, userId });
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  authService.loginUser(email, password, (err, result) => {
    if (err) return res.status(401).json({ error: err.message });
    res.json(result);
  });
});

module.exports = router;
