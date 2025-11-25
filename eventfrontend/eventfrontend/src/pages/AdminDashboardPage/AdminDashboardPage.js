import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from '../../components/AdminDashboard/Sidebar';
import './AdminDashboardPage.css';

const AdminDashboardPage = () => {
  const [totalUsers, setTotalUsers] = useState(0);
  const [upcomingEvents, setUpcomingEvents] = useState(0);
  const [pastEvents, setPastEvents] = useState(0);
  const [totalSoldTickets, setTotalSoldTickets] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  const API_URL = "http://localhost:8000/api";

  // Fetch Users
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const { data } = await axios.get(`${API_URL}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTotalUsers(data.length);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  // Fetch Upcoming Events
  const fetchUpcomingEvents = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const { data } = await axios.get(`${API_URL}/events/upcoming`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUpcomingEvents(data.length);
    } catch (error) {
      console.error("Failed to fetch upcoming events:", error);
    }
  };

  // Fetch Past Events
  const fetchPastEvents = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const { data } = await axios.get(`${API_URL}/events/past`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPastEvents(data.length);
    } catch (error) {
      console.error("Failed to fetch past events:", error);
    }
  };

  // Fetch Total Sold Tickets and Total Revenue
  const fetchSoldTicketsAndRevenue = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const { data } = await axios.get(`${API_URL}/reports/monthly`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTotalSoldTickets(data.totalTicketsSold || 0); // Assuming data.totalTicketsSold exists
      setTotalRevenue(data.totalRevenue || 0); // Assuming data.totalRevenue exists
    } catch (error) {
      console.error("Failed to fetch sold tickets and revenue:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchUpcomingEvents();
    fetchPastEvents();
    fetchSoldTicketsAndRevenue(); // Fetch Total Sold Tickets and Revenue on load
  }, []);

  return (
    <div className="admin-dashboard">
      <Sidebar />

      <div className="dashboard-content">
        <div className="welcome-section">
          <h1>Welcome Admin, Manage Your Event App</h1>
          <p>Quickly access your app's data and manage events, users, and more.</p>
        </div>

        <div className="cards-container">
        <div className="card">
            <h3>Total Sold Tickets</h3>
            <p className="card-value">{totalSoldTickets}</p>
            <h3>Total Revenue</h3>
            <p className="card-value">sh:{totalRevenue}</p>
          </div>
          <div className="card">
            <h3>Total Users</h3>
            <p className="card-value">{totalUsers}</p>
          </div>

          <div className="card">
            <h3>Upcoming Events</h3>
            <p className="card-value">{upcomingEvents}</p>
          </div>

          <div className="card">
            <h3>Past Events</h3>
            <p className="card-value">{pastEvents}</p>
          </div>

         
        </div>

        <div className="recent-activity">
          <h2>Recent Activities</h2>
          <ul>
            <li>User "John Doe" registered.</li>
            <li>Event "Tech Conference 2025" was created.</li>
            <li>Event "Hackathon 2025" was updated.</li>
            <li>New user "Jane Smith" registered.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
