const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
    month: { type: String },
    year: { type: Number },
    totalRevenue: { type: Number },
    totalTicketsSold: { type: Number },
    customStartDate: { type: Date },
    customEndDate: { type: Date },
    reportType: { type: String } // e.g., "monthly", "custom", etc.
});

module.exports = mongoose.model('Report', ReportSchema);
