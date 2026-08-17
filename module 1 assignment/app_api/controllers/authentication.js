const passport = require('passport');
const mongoose = require('mongoose');

const User = mongoose.model('users');

// POST: /api/register
// Create a user and return a JWT for that user.
const register = async (req, res) => {
  if (!req.body.name || !req.body.email || !req.body.password) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  try {
    const existingUser = await User.findOne({
      email: req.body.email.toLowerCase()
    }).exec();

    if (existingUser) {
      return res.status(409).json({ message: 'A user with that email already exists.' });
    }

    const user = new User({
      name: req.body.name,
      email: req.body.email
    });

    user.setPassword(req.body.password);
    await user.save();

    return res.status(201).json({ token: user.generateJWT() });
  } catch (error) {
    console.error('Error registering user:', error);
    return res.status(400).json({
      message: 'Unable to register the user.',
      error: error.message
    });
  }
};

// POST: /api/login
// Validate credentials with Passport and return a new JWT.
const login = (req, res) => {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  passport.authenticate('local', (error, user, info) => {
    if (error) {
      return res.status(500).json({ message: 'Authentication failed.' });
    }

    if (!user) {
      return res.status(401).json(info || { message: 'Invalid login.' });
    }

    return res.status(200).json({ token: user.generateJWT() });
  })(req, res);
};

module.exports = {
  register,
  login
};
