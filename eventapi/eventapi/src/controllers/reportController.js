const Report = require('../models/Report');
const Ticket = require('../models/Ticket');

// Generate a monthly income report
exports.monthlyIncomeReport = async (req, res) => {
    try {
        const startDate = new Date();
        startDate.setDate(1);
        startDate.setHours(0, 0, 0, 0);

        const endDate = new Date();
        endDate.setMonth(endDate.getMonth() + 1);
        endDate.setDate(0);
        endDate.setHours(23, 59, 59, 999);

        const tickets = await Ticket.aggregate([
            { $match: { purchasedAt: { $gte: startDate, $lte: endDate } } },
            { $lookup: { from: 'events', localField: 'event', foreignField: '_id', as: 'event' } },
            { $unwind: '$event' },
            { $unwind: '$event.ticketTypes' }, // Unwind the ticketTypes array
            { $group: { 
                _id: null, 
                totalRevenue: { $sum: { $multiply: ["$quantity", "$event.ticketTypes.price"] } }, 
                totalTicketsSold: { $sum: "$quantity" } 
            } }
        ]);

        const report = new Report({
            month: startDate.toLocaleString('default', { month: 'long' }),
            year: startDate.getFullYear(),
            totalRevenue: tickets[0]?.totalRevenue || 0,
            totalTicketsSold: tickets[0]?.totalTicketsSold || 0,
            reportType: 'monthly'
        });

        await report.save();
        res.json(report);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Generate historical report analysis for a specific year
exports.historicalReportAnalysis = async (req, res) => {
    try {
        const { year } = req.query;

        const reports = await Report.find({ year }).sort({ month: 1 });

        if (!reports.length) return res.status(404).json({ message: 'you have zero reports for this year' });

        res.json(reports);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Generate a report for a custom time range
exports.customTimeRangeReport = async (req, res) => {
    try {
        const { startDate, endDate } = req.query;

        const tickets = await Ticket.aggregate([
            { $match: { purchasedAt: { $gte: new Date(startDate), $lte: new Date(endDate) } } },
            { $lookup: { from: 'events', localField: 'event', foreignField: '_id', as: 'event' } },
            { $unwind: '$event' },
            { $unwind: '$event.ticketTypes' }, // Unwind the ticketTypes array
            { $group: { 
                _id: null, 
                totalRevenue: { $sum: { $multiply: ["$quantity", "$event.ticketTypes.price"] } }, 
                totalTicketsSold: { $sum: "$quantity" } 
            } }
        ]);

        const report = new Report({
            customStartDate: new Date(startDate),
            customEndDate: new Date(endDate),
            totalRevenue: tickets[0]?.totalRevenue || 0,
            totalTicketsSold: tickets[0]?.totalTicketsSold || 0,
            reportType: 'custom'
        });

        await report.save();
        res.json(report);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Automated report generation (e.g., daily)
const cron = require('node-cron');

cron.schedule('0 0 * * *', async () => { // Every day at midnight
    try {
        const startDate = new Date();
        startDate.setDate(1);
        startDate.setHours(0, 0, 0, 0);

        const endDate = new Date();
        endDate.setMonth(endDate.getMonth() + 1);
        endDate.setDate(0);
        endDate.setHours(23, 59, 59, 999);

        const tickets = await Ticket.aggregate([
            { $match: { purchasedAt: { $gte: startDate, $lte: endDate } } },
            { $lookup: { from: 'events', localField: 'event', foreignField: '_id', as: 'event' } },
            { $unwind: '$event' },
            { $unwind: '$event.ticketTypes' }, // Unwind the ticketTypes array
            { $group: { 
                _id: null, 
                totalRevenue: { $sum: { $multiply: ["$quantity", "$event.ticketTypes.price"] } }, 
                totalTicketsSold: { $sum: "$quantity" } 
            } }
        ]);

        const report = new Report({
            month: startDate.toLocaleString('default', { month: 'long' }),
            year: startDate.getFullYear(),
            totalRevenue: tickets[0]?.totalRevenue || 0,
            totalTicketsSold: tickets[0]?.totalTicketsSold || 0,
            reportType: 'monthly'
        });

        await report.save();
    } catch (error) {
        console.error('Error generating automated report:', error.message);
    }
});
