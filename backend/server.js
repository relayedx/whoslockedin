const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();
const app = express();

// middleware
app.use(express.json());

// routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/workouts', require('./routes/workouts'));
app.use('/api/workouts/:workoutId/exercises', require('./routes/exercises'));


// 
app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// chest and triceps workout id: 69cc8b37f2c0c3724b8fe03e
// bicep curl exercise id: 69cc8b37f2c0c3724b8fe03f