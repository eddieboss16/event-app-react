require('dotenv').config();
require('./utils/cronJobs'); // Import cron jobs
const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const eventRoutes = require('./routes/eventRoutes');
const ticketRoutes = require('./routes/ticketRoutes');
const reportRoutes = require('./routes/reportRoutes');
const mpesaRoutes = require('./routes/mpesa'); 
const cors = require('cors');
const helmet = require('helmet');
const rateLimitMiddleware = require('./middlewares/rateLimitMiddleware');
const authMiddleware = require('./middlewares/authMiddleware');
const roleMiddleware = require('./middlewares/roleMiddleware');

const app = express();
connectDB();

// Security and Performance Enhancements
app.use(cors({
  credentials: true,
  origin: ['http://localhost:3000']
}));
app.use(helmet());
app.use(rateLimitMiddleware);
app.use(express.json());

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/mpesa', mpesaRoutes);
app.use('/api/admin', authMiddleware, roleMiddleware('admin'), (req, res) => {
    res.send('Admin route');
});

// Handling 404 Errors
app.use((req, res, next) => {
  const err = new Error("Not Found");
  err.status = 404;
  next(err);
});

// Global Error Handler
app.use((err, req, res, next) => {
  res.status(err.status || 500);
  res.send({
    error: {
      status: err.status || 500,
      message: err.message
    }
  });
});

// Starting the Server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
