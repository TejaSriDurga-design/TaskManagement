
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const app = express();

const taskRoutes = require('./routes/taskRoutes');

const errorHandler = require('./middleware/errorMiddleware');
const authRoutes = require('./routes/authRoutes');
// Middleware
app.use(express.json());
app.use(helmet());
app.use(cors({
    origin: 'http://localhost:5173'
}));

// Connect task routes
app.use('/api/tasks', taskRoutes);

// Connect auth routes
app.use('/api/auth', authRoutes);

// Handle unknown routes
app.use((req, res, next) => {
    const error = new Error("Route not found");
    error.status = 404;
    next(error);
});

// Centralized error handling
app.use(errorHandler);

module.exports = app;
