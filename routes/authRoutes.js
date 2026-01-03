const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const User = require('../models/User'); // <-- you MUST import User

// Register user
router.post('/register', register);

// Login user
router.post('/login', login);



module.exports = router;
