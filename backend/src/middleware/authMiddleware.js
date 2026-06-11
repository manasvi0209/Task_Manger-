const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // Check if the request contains an Authorization header starting with "Bearer"
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extract the token from the header (format: "Bearer <token_string>")
      token = req.headers.authorization.split(' ')[1];

      // Decode and verify the token using your JWT secret key
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Fetch the user from the database using the ID in the token, but omit the password
      req.user = await User.findById(decoded.id).select('-password');

      // Move on to the actual controller function
      next();
    } catch (error) {
      console.error('Token verification failed:', error.message);
      res.status(401).json({ message: 'Not authorized, token invalid or expired' });
    }
  }

  // If no token was provided at all
  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};

module.exports = { protect };