import React from 'react';
import { useNavigate } from 'react-router-dom'; // Use useNavigate for navigation
import { FaMapMarkerAlt, FaCalendarAlt, FaClock } from 'react-icons/fa';
import './EventCard.css';

const EventCard = ({ id, title, date, time, venue, image ,isPastEvent }) => {
  const navigate = useNavigate(); // Initialize useNavigate hook

  // Navigate to the event detail page when the button is clicked
  const handleClick = () => {
    navigate(`/event/${id}`); // Use navigate to redirect to the event details page
  };

  return (
    <div className="event-card">
      {/* Event Image */}
      {image ? (
        <img src={image} alt={title} className="event-card-image" />
      ) : (
        <div className="event-card-placeholder">No Image</div>
      )}

      <div className="event-card-content">
        <h2 className="event-card-title">{title}</h2>

        <div className="event-card-detail">
          <FaCalendarAlt className="event-card-icon event-card-icon-blue" />
          <span>{date}</span>
        </div>

        <div className="event-card-detail">
          <FaClock className="event-card-icon event-card-icon-green" />
          <span>{time}</span>
        </div>

        <div className="event-card-detail">
          <FaMapMarkerAlt className="event-card-icon event-card-icon-red" />
          <span>{venue}</span>
        </div>

        <button className="event-card-button" onClick={handleClick}>
          {isPastEvent ? "View Details" : "Buy Tickets"}
        </button>
      </div>
    </div>
  );
};

export default EventCard;
