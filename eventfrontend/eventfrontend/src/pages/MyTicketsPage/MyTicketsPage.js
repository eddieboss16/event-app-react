import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaTag } from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css";
import "./MyTicketsPage.css"; // Ensure you have styling

const MyTicketsPage = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const token = localStorage.getItem("x-auth-token");
        if (!token) {
          setError("Authentication token is missing. Please log in.");
          toast.error("Authentication token is missing. Please log in.");
          setLoading(false);
          return;
        }

        const response = await axios.get("http://localhost:8000/api/tickets/my-tickets", {
          headers: { "x-auth-token": token },
        });

        if (response.data.length === 0) {
          setError("No tickets found.");
          toast.warn("You have not booked any tickets yet.");
        } else {
          setTickets(response.data);
        }

        setLoading(false);
      } catch (err) {
        setError("Error fetching tickets.");
        setLoading(false);
        toast.error("Failed to load your tickets. Please try again.");
      }
    };

    fetchTickets();
  }, []);

  if (loading) return <div className="loading">Loading your tickets...</div>;
  if (error) return <div className="error">{error}</div>;
  if (tickets.length === 0) return <div className="no-tickets">No tickets found. Please book some tickets.</div>;

  return (
    <div className="my-tickets-page">
      <h1 className="page-title">Purchased tickets</h1>
      <div className="tickets-container">
        {tickets.map((ticket, index) => (
          <div key={index} className="ticket-card">
            <div className="ticket-image">
              <img src={ticket.event.picture || 'https://via.placeholder.com/300'} alt={ticket.event.title} />
            </div>
            <div className="ticket-info">
              <h2 className="event-title">{ticket.event.title}</h2>
              <p className="event-price">KES {ticket.event.ticketTypes.find(t => t.type === ticket.type)?.price}</p>
              <div className="ticket-details">
                <p><FaCalendarAlt className="icon blue" /> {new Date(ticket.event.date).toLocaleDateString()}</p>
                <p><FaClock className="icon green" /> {ticket.event.time}</p>
                <p><FaMapMarkerAlt className="icon red" /> {ticket.event.venue}</p>
                <p><FaTag className="icon" /> {ticket.type} - {ticket.quantity} ticket(s)</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyTicketsPage;
