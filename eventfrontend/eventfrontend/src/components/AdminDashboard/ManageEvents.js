import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import EventizzSidebar from "./Sidebar"; // Import Sidebar
import "./AdminDashboard.css"; // Import global CSS
import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    venue: "",
    category: "music", // Default category
    picture: "",
    ticketTypes: [{ type: "VIP", price: 0, quantity: 0 }],
  });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_URL = "http://localhost:8000/api/events"; // Update the API URL if necessary

  // Fetch events
  const fetchEvents = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/upcoming`);
      setEvents(response.data);
    } catch (err) {
      setError("Failed to fetch events.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTicketChange = (index, field, value) => {
    const updatedTickets = [...formData.ticketTypes];
    updatedTickets[index][field] = field === "price" || field === "quantity" ? Number(value) : value;
    setFormData((prev) => ({ ...prev, ticketTypes: updatedTickets }));
  };

  const addTicketType = () => {
    setFormData((prev) => ({
      ...prev,
      ticketTypes: [...prev.ticketTypes, { type: "Regular", price: 0, quantity: 0 }],
    }));
  };

  const removeTicketType = (index) => {
    const updatedTickets = formData.ticketTypes.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, ticketTypes: updatedTickets }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const sanitizedFormData = {
      ...formData,
      ticketTypes: formData.ticketTypes.map(({ _id, ...rest }) => rest),
    };

    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, sanitizedFormData, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
      } else {
        await axios.post(API_URL, sanitizedFormData, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
      }

      fetchEvents(); // Refresh event list
      setFormData({
        title: "",
        description: "",
        date: "",
        time: "",
        venue: "",
        category: "music",
        picture: "",
        ticketTypes: [{ type: "VIP", price: 0, quantity: 0 }],
      });
      setEditId(null); // Reset edit state
    } catch (err) {
      console.error("Error saving event:", err.response || err.message);

      if (err.response) {
        setError(
          err.response.data.error || "Failed to save event. Please try again."
        );
      } else {
        setError("Network error. Please check your connection and try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (event) => {
    setEditId(event._id);
    setFormData({
      title: event.title,
      description: event.description,
      date: event.date.split("T")[0], // Format date for input
      time: event.time,
      venue: event.venue,
      category: event.category,
      picture: event.picture,
      ticketTypes: event.ticketTypes,
    });
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      fetchEvents();
      toast.success("Event deleted successfully");
    } catch (err) {
      toast.error("Failed to delete event");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div className="admin-dashboard d-flex">
      <EventizzSidebar /> {/* Sidebar */}
      <div className="dashboard-content container-fluid px-4 mt-4">
        <h2 className="mb-4 text-center" style={{ color: "#003366" }}>
          Manage Events
        </h2>
        {error && <p className="text-danger">{error}</p>}

        {/* Event List Section */}
      
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="card shadow p-4">
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Date</th>
                    <th>Venue</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map((event) => (
                    <tr key={event._id}>
                      <td>{event.title}</td>
                      <td>{event.description}</td>
                      <td>{event.date}</td>
                      <td>{event.venue}</td>
                      <td>
                        <button
                          className="btn btn-warning btn-sm mr-2"
                          onClick={() => handleEdit(event)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(event._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Event Form Section */}
        <div className="row mb-4">
          <div className="col-md-8 mx-auto">
            <div className="card event-form-card">
              <div className="card-body">
              <h3 className="card-title text-center text-navy mb-4">
  {editId ? "Edit Event" : "Create Event"}
</h3>

                <form onSubmit={handleSubmit}>
                  <div className="form-group mb-3">
                    <input
                      type="text"
                      name="title"
                      placeholder="Event Title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      className="form-control"
                    />
                  </div>
                  <div className="form-group mb-3">
                    <textarea
                      name="description"
                      placeholder="Description"
                      value={formData.description}
                      onChange={handleInputChange}
                      className="form-control"
                    ></textarea>
                  </div>
                  <div className="form-row mb-3">
                    <div className="col-md-6">
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        required
                        className="form-control"
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        className="form-control"
                      />
                    </div>
                  </div>
                  <div className="form-group mb-3">
                    <input
                      type="text"
                      name="venue"
                      placeholder="Venue"
                      value={formData.venue}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>
                  <div className="form-group mb-3">
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="form-control"
                    >
                      <option value="music">Music</option>
                      <option value="concert">Concert</option>
                      <option value="comedy">Comedy</option>
                      <option value="education">Education</option>
                      <option value="technology">Technology</option>
                    </select>
                  </div>
                  <div className="form-group mb-3">
                    <input
                      type="text"
                      name="picture"
                      placeholder="Picture URL"
                      value={formData.picture}
                      onChange={handleInputChange}
                      className="form-control"
                    />
                  </div>

                  <h3 className="mb-3">Ticket Types</h3>
                  {formData.ticketTypes.map((ticket, index) => (
                    <div key={index} className="mb-3">
                      <div className="form-row">
                        <div className="col-md-4">
                          <select
                            value={ticket.type}
                            onChange={(e) => handleTicketChange(index, "type", e.target.value)}
                            className="form-control"
                          >
                            <option value="VIP">VIP</option>
                            <option value="Regular">Regular</option>
                            <option value="VVIP">VVIP</option>
                          </select>
                        </div>
                        <div className="col-md-4">
                          <input
                            type="number"
                            placeholder="Price"
                            value={ticket.price}
                            onChange={(e) => handleTicketChange(index, "price", e.target.value)}
                            className="form-control"
                          />
                        </div>
                        <div className="col-md-4">
                          <input
                            type="number"
                            placeholder="Quantity"
                            value={ticket.quantity}
                            onChange={(e) => handleTicketChange(index, "quantity", e.target.value)}
                            className="form-control"
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeTicketType(index)}
                        className="btn btn-danger mt-2"
                      >
                        Remove Ticket Type
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={addTicketType}
                    className="btn btn-primary mb-3"
                  >
                    Add Ticket Type
                  </button>

                  <button type="submit" disabled={loading} className="btn btn-success w-100">
                    {editId ? "Update Event" : "Create Event"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageEvents;
