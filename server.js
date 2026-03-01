require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/courses', require('./routes/courseRoutes'));
app.use('/api/v1/enrollments', require('./routes/enrollmentRoutes'));

// Database sync and server start
const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, async () => {
        console.log(`Server is running on port ${PORT}`);
        try {
            await db.query('SELECT 1');
            console.log('Database connected successfully');
            require('./models/schema'); // initialize schema
        } catch (error) {
            console.error('Database connection failed:', error);
        }
    });
}

// Export for Vercel
module.exports = app;
