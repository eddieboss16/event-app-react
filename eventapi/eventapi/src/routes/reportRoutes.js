const express = require('express');
const {
    monthlyIncomeReport,
    historicalReportAnalysis,
    customTimeRangeReport
} = require('../controllers/reportController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const router = express.Router();

// Route to get the monthly income report
router.get('/monthly', authMiddleware, roleMiddleware('admin'), monthlyIncomeReport);

// Route to get historical report analysis for a specific year
router.get('/historical', authMiddleware, roleMiddleware('admin'), historicalReportAnalysis);

// Route to get a report for a custom time range
router.get('/custom', authMiddleware, roleMiddleware('admin'), customTimeRangeReport);

module.exports = router;
