const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db.js');
const authRoutes = require('./src/routes/authRoutes.js');
const taskRoutes = require('./src/routes/taskRoutes.js'); // 👈 1. Import task routes

// Load environment variables
dotenv.config();
console.log("Checking MONGO_URI:", process.env.MONGO_URI);

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors()); 
app.use(express.json()); 

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes); // 👈 2. Mount task routes at /api/tasks

// Base Test Route
app.get('/', (req, res) => {
  res.send('API is running successfully...');
});

// Start the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server spinning on port ${PORT} in dev mode`);
});