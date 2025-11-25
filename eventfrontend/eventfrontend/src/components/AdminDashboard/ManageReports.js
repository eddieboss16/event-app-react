import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import EventizzSidebar from './Sidebar'; // Import Sidebar
import './AdminDashboard.css'; // Import global CSS

const ManageReports = () => {
  const [reports, setReports] = useState([]);
  const [year, setYear] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Fetch monthly and historical reports on load
  useEffect(() => {
    const fetchMonthlyReport = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const { data } = await axios.get('http://localhost:8000/api/reports/monthly', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReports([data]);
      } catch (error) {
        toast.error('Failed to fetch monthly report');
      }
    };

    fetchMonthlyReport();
  }, []);

  // Fetch historical reports for a given year
  const handleHistoricalReport = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const { data } = await axios.get(`http://localhost:8000/api/reports/historical?year=${year}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReports(data);
    } catch (error) {
      toast.error('Failed to fetch historical reports');
    }
  };

  // Fetch custom reports for a custom time range
  const handleCustomTimeRangeReport = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const { data } = await axios.get(
        `http://localhost:8000/api/reports/custom?startDate=${startDate}&endDate=${endDate}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setReports([data]);
    } catch (error) {
      toast.error('Failed to fetch custom report');
    }
  };

  return (
    <div className="admin-dashboard d-flex">
      <EventizzSidebar /> {/* Sidebar */}
      <div className="dashboard-content container-fluid px-4 mt-4">
        <div className="manage-reports">
          <h2 className="report-heading">🌟 Manage Reports with Ease</h2>

          {/* Form for Historical Report */}
          <div className="report-form">
            <h3>Generate Historical Report</h3>
            <input
              type="number"
              className="report-input"
              placeholder="Enter Year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />
            <button className="report-button" onClick={handleHistoricalReport}>Generate</button>
          </div>

          {/* Form for Custom Time Range Report */}
          <div className="report-form">
            <h3>Generate Custom Time Range Report</h3>
            <input
              type="date"
              className="report-input"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <input
              type="date"
              className="report-input"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
            <button className="report-button" onClick={handleCustomTimeRangeReport}>Generate</button>
          </div>

          {/* Reports List */}
          <div className="reports-list">
            <h3 className="report-heading">✨ Generated Reports</h3>
            <table className="report-table">
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Year</th>
                  <th>Total Revenue</th>
                  <th>Total Tickets Sold</th>
                  <th>Report Type</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report, index) => (
                  <tr key={index} className="report-row">
                    <td>{report.month || ''}</td>
                    <td>{report.year || ''}</td>
                    <td>{`Ksh ${report.totalRevenue.toLocaleString() || '0'}`}</td>

                    <td>{report.totalTicketsSold || 0}</td>
                    <td>{report.reportType}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageReports;
