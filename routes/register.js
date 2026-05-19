var express = require('express');
var router = express.Router();

const User = require('../models/userschema'); 


router.get('/', function(req, res, next) {
  
  res.render('register'); 
});


router.post('/', async function(req, res, next) {
  try {
    const { email, password } = req.body;

   
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide both email and password.' });
    }

  
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'An account with this email already exists.' });
    }

    
    const newUser = new User({ email, password });
    await newUser.save();

    
    res.status(201).json({
      message: 'User registered successfully!',
      user: {
        id: newUser._id,
        email: newUser.email
      }
    });

    res.redirect('/dashboard');

  } catch (error) {
    console.error('Sign-up error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

module.exports = router;