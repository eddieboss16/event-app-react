import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FaUsers,
  FaCalendarAlt,
  FaChartBar,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";
import AuthContext from "../../utils/authcontext";

const EventizzSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Get current route
  const { logout } = React.useContext(AuthContext);

  const sidebarItems = [
    { icon: <FaUsers />, label: "Users", key: "/users", to: "/users" },
    { icon: <FaCalendarAlt />, label: "Events", key: "/events", to: "/events" },
    {
      icon: <FaCalendarAlt />,
      label: "Booked Events",
      key: "/booked-events",
      to: "/booked-events",
    },
    { icon: <FaChartBar />, label: "Analytics", key: "/analytics", to: "/analytics" },
    { icon: <FaUser />, label: "Profile", key: "/me", to: "/me" },
    { icon: <FaSignOutAlt />, label: "Logout", key: "logout", to: "/logout" },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.title}>ETZE</h2>
      <nav>
        {sidebarItems.map((item) => {
          const isActive = location.pathname === item.key;

          return (
            <button
              key={item.key}
              onClick={() => {
                item.key === "logout" ? handleLogout() : handleNavigation(item.to);
              }}
              style={{
                ...styles.navButton,
                backgroundColor: isActive ? "#FF8C42" : "transparent",
                color: isActive ? "#fff" : "#000",
              }}
              className="sidebar-button"
            >
              <span style={styles.icon}>{item.icon}</span>
              <span style={styles.label}>{item.label}</span>
            </button>
          );
        })}
      </nav>
      <style>
        {`
          .sidebar-button:hover {
            background-color: #FF8C42 !important;
            color: #fff !important;
          }
          .sidebar-button.active {
            background-color: #FF8C42;
            color: #fff;
          }
        `}
      </style>
    </div>
  );
};

const styles = {
  sidebar: {
    background: "linear-gradient(to bottom, #FFF3E0, #FFB74D)",
    height: "100vh",
    width: "260px",
    padding: "20px",
    boxShadow: "4px 0 10px rgba(0, 0, 0, 0.1)",
    borderTopRightRadius: "20px",
    borderBottomRightRadius: "20px",
  },
  title: {
    fontSize: "24px",
    fontWeight: "bold",
    textAlign: "center",
    color: "black",
    marginBottom: "30px",
  },
  navButton: {
    display: "flex",
    alignItems: "center",
    width: "100%",
    padding: "14px",
    marginBottom: "12px",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "500",
    border: "none",
    transition: "0.3s ease",
    textAlign: "left",
  },
  icon: {
    marginRight: "12px",
    fontSize: "20px",
    color: "#fff", // Icons are always white
  },
  label: {
    flex: 1,
  },
};

export default EventizzSidebar;
