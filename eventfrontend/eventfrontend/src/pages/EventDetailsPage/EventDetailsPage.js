import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaTag } from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css";
import "./EventDetailsPage.css";

const EventDetailsPage = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [ticketCounts, setTicketCounts] = useState({});
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showPhoneInput, setShowPhoneInput] = useState(false);

  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/events/${id}`);
        const eventData = response.data;
        setEvent(eventData);

        // Initialize ticket counts
        const initialCounts = {};
        eventData.ticketTypes.forEach((ticket) => {
          initialCounts[ticket.type.toLowerCase()] = 0;
        });
        setTicketCounts(initialCounts);

        setLoading(false);
      } catch (err) {
        setError("Error fetching event details.");
        setLoading(false);
        toast.error("Failed to fetch event details. Please try again.");
      }
    };

    fetchEventDetails();
  }, [id]);

  const handleIncrease = (type) => {
    setTicketCounts((prevCounts) => ({
      ...prevCounts,
      [type]: prevCounts[type] + 1,
    }));
  };

  const handleDecrease = (type) => {
    setTicketCounts((prevCounts) => ({
      ...prevCounts,
      [type]: prevCounts[type] > 0 ? prevCounts[type] - 1 : 0,
    }));
  };

  const calculateTotal = () => {
    if (!event) return 0;
    return event.ticketTypes.reduce((total, ticket) => {
      const count = ticketCounts[ticket.type.toLowerCase()] || 0;
      return total + count * ticket.price;
    }, 0);
  };

  const handleShowPhoneInput = () => {
    setShowPhoneInput(true);
  };

  const handlePhoneSubmit = async () => {
    const token = localStorage.getItem("x-auth-token");
    if (!token) {
      setError("Authentication token is missing. Please log in.");
      toast.error("Authentication token is missing. Please log in.");
      return;
    }

    const ticketsToPurchase = event.ticketTypes
      .filter((ticket) => ticketCounts[ticket.type.toLowerCase()] > 0)
      .map((ticket) => ({
        type: ticket.type,
        quantity: ticketCounts[ticket.type.toLowerCase()],
      }));

    if (ticketsToPurchase.length === 0) {
      toast.warn("Please select at least one ticket.");
      return;
    }

    const payload = {
      eventId: event._id,
      tickets: ticketsToPurchase,
    };

    try {
      const response = await axios.post(
        "http://localhost:8000/api/tickets/purchase",
        payload,
        {
          headers: { "x-auth-token": token },
        }
      );

      toast.success(response.data.message || "Tickets booked successfully!");
    } catch (err) {
      console.error("Error booking tickets:", err);
      toast.success(err.response?.data?.message || "Payment initiated successfully.");
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!event) return <div className="loading">No event found</div>;

  // Check if event is in the past
  const eventDate = new Date(event.date);
  const today = new Date();
  const isPastEvent = eventDate < today;

  return (
    <div className="event-page">
      <div className="event-container">
        <div className="event-image">
          <img src={event.picture} alt={event.title} />
          <p className="event-category">
            <strong>Event Type:</strong> <span className="category-name">{event.category}</span>
          </p>
        </div>

        <div className="event-details">
          <h1 className="event-title">{event.title}</h1>
          <p className="event-description">{event.description}</p>
          <div className="event-meta">
            <p>
              <FaCalendarAlt className="icon blue" /> {eventDate.toLocaleDateString()}
            </p>
            <p>
              <FaClock className="icon green" /> {event.time}
            </p>
            <p>
              <FaMapMarkerAlt className="icon red" /> {event.venue}
            </p>
          </div>

          {/* If event is past, show a message instead of ticket options */}
          {isPastEvent ? (
            <p className="past-event-message" style={{ color: "red", fontWeight: "bold" }}>
              ❌ You cannot book an event from the past.
            </p>
          ) : (
            <>
              <div className="tickets-section">
                <h2>Tickets</h2>
                <div className="tickets-grid">
                  {event.ticketTypes.map((ticket, index) => (
                    <div key={index} className="ticket-box">
                      <h3>
                        <FaTag className="icon" /> {ticket.type}
                      </h3>
                      <p>KES: {ticket.price}</p>
                      <div className="ticket-controls">
                        <button onClick={() => handleDecrease(ticket.type.toLowerCase())}>-</button>
                        <span>{ticketCounts[ticket.type.toLowerCase()]}</span>
                        <button onClick={() => handleIncrease(ticket.type.toLowerCase())}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="book-section">
                <p className="total">Total: KES {calculateTotal()}</p>
                <button className="book-btn" onClick={handleShowPhoneInput}>
                  Book Tickets
                </button>
              </div>
            </>
          )}

          {/* Phone input form (only if event is not past) */}
          {showPhoneInput && !isPastEvent && (
            <div className="phone-input-section">
          
              <input
                type="text"
                placeholder="Enter your phone number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="phone-input"
              />
              <button className="submit-btn" onClick={handlePhoneSubmit}>
                Submit & Pay via M-Pesa
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDetailsPage;
