import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table,Spinner, Alert, Card } from "react-bootstrap";
import { toast } from "react-toastify";
import EventizzSidebar from "./Sidebar"; // Import Sidebar
import "./AdminDashboard.css"; // Import global CSS

const BookedEvent = () => {
  const [bookedEvents, setBookedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const storedEvents = JSON.parse(localStorage.getItem("bookedEvents"));
    if (storedEvents) {
      setBookedEvents(storedEvents);
      setLoading(false);
    } else {
      fetchBookedEvents();
    }
  }, []);

  const fetchBookedEvents = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const { data } = await axios.get("http://localhost:8000/api/tickets/all-tickets", {
        headers: { Authorization: `Bearer ${token}` },
      });

      localStorage.setItem("bookedEvents", JSON.stringify(data));
      setBookedEvents(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load booked events.");
      toast.error("Failed to fetch booked events");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-dashboard d-flex">
      <EventizzSidebar /> {/* Sidebar */}
      <div className="dashboard-content container-fluid px-4 mt-4">
        <Card className="shadow-sm border-0 rounded-3 p-4">
          <h2 className="text-center mb-4" style={{ 
            color: 'navy',
            fontWeight: "600",
            borderBottom: "2px solidrgb(62, 84, 115)",
            paddingBottom: "10px"
          }}>
            🎟️ Booked Events
          </h2>

          {loading ? (
            <div className="d-flex justify-content-center my-4">
              <Spinner animation="border" variant="primary">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
            </div>
          ) : error ? (
            <Alert variant="danger" className="text-center">{error}</Alert>
          ) : bookedEvents.length === 0 ? (
            <Alert variant="info" className="text-center">No booked events found.</Alert>
          ) : (
            <Table bordered hover responsive className="text-center" style={{ borderRadius: "10px", overflow: "hidden" }}>
              <thead className="table-dark">
                <tr>
                  <th>User</th>
                  <th>Event</th>
                  <th>Type</th>
                  <th>Quantity</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {bookedEvents.map((ticket, index) => (
                  <tr key={ticket._id} 
                    style={{ background: index % 2 === 0 ? "#F9FAFB" : "#E5E7EB", transition: "0.3s" }} 
                    onMouseEnter={(e) => e.currentTarget.style.background = "#D1D5DB"}
                    onMouseLeave={(e) => e.currentTarget.style.background = index % 2 === 0 ? "#F9FAFB" : "#E5E7EB"}
                  >
                    <td>{ticket.user?.name || ticket.user?.email || "Unknown User"}</td>
                    <td>{ticket.event?.title || "Unknown Event"}</td>
                    <td>{ticket.type}</td>
                    <td>{ticket.quantity}</td>
                    <td>{new Date(ticket.purchasedAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card>
      </div>
    </div>
  );
};

export default BookedEvent;
