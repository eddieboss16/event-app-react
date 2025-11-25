import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import EventizzSidebar from "./Sidebar"; // Import Sidebar
import "./AdminDashboard.css"; // Import global CSS
import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap

const ManageUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const { data } = await axios.get("http://localhost:8000/api/users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(data);
      } catch (error) {
        toast.error("Failed to fetch users");
      }
    };

    fetchUsers();
  }, []);

  const handleDelete = async (userId) => {
    try {
      const token = localStorage.getItem("authToken");
      await axios.delete(`http://localhost:8000/api/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(users.filter((user) => user._id !== userId));
      toast.success("User deleted successfully");
    } catch (error) {
      toast.error("Failed to delete user");
    }
  };

  const handlePromote = async (userId) => {
    try {
      const token = localStorage.getItem("authToken");
      await axios.put(
        `http://localhost:8000/api/users/promote/${userId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setUsers(
        users.map((user) =>
          user._id === userId ? { ...user, role: "organiser" } : user
        )
      );

      toast.success("User promoted to organiser successfully");
    } catch (error) {
      toast.error("Failed to promote user");
    }
  };

  return (
    <div className="admin-dashboard d-flex">
      <EventizzSidebar /> {/* Sidebar */}
      <div className="dashboard-content container mt-4">
      <h2 className="mb-4 text-center" style={{ color: "#003366" }}>Manage Users</h2>

        
        <div className="card shadow p-4">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.username}</td>
                    <td>{user.email}</td>
                    <td>
                      <span
                        className={`badge`}
                        style={{ backgroundColor: "#003366", color: "#fff" }} // Navy color for role
                      >
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm"
                        style={{
                          backgroundColor: "red", // Red for Delete
                          color: "#fff",
                          marginRight: "8px",
                        }}
                        onClick={() => handleDelete(user._id)}
                      >
                        Delete
                      </button>
                      {user.role !== "admin" && (
                        <button
                          className="btn btn-sm"
                          style={{
                            backgroundColor: "green", // Green for Promote
                            color: "#fff",
                          }}
                          onClick={() => handlePromote(user._id)}
                        >
                          Promote
                        </button>
                      )}
                    </td>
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

export default ManageUsers;
