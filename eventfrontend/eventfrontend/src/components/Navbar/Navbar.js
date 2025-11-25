import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../../utils/authcontext';
import './Navbar.css';

const Navbar = ({ setIsContactVisible }) => {
    const { user } = useContext(AuthContext);
    const [isMenuOpen, setMenuOpen] = useState(false);

    // Toggle menu open/close state
    const toggleMenu = () => {
        setMenuOpen(prevState => !prevState);
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-brand">
                    <Link to="/" onClick={() => setMenuOpen(false)}>Etze</Link>
                </div>
                <button 
                    className="navbar-toggle" 
                    onClick={toggleMenu} 
                    aria-label="Toggle Menu"
                    aria-expanded={isMenuOpen}
                >
                    ☰
                </button>
                <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
                    <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to="/book-organisers" onClick={() => setMenuOpen(false)}>Book Organisers</Link>
                    <Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link>
                    <Link onClick={() => setIsContactVisible(true)}>Contact Us</Link> {/* Trigger Contact Card */}
                    <Link to="/my-tickets" onClick={() => setMenuOpen(false)}>MyTickets</Link>
                    

                    {user ? (
  <>
    {user.role !== 'admin' && ( // Check if the user is not an admin
      <>
        {/* Profile link for all non-admins */}
        {user.role === 'organiser' && (
          <Link to="/organiser-dashboard" onClick={() => setMenuOpen(false)}>Organiser Dashboard</Link>
          
        )}
        <Link to="/me" onClick={() => setMenuOpen(false)}>Profile</Link> 
      </>
    )}
    {user.role === 'admin' && (
      <Link to="/admin" onClick={() => setMenuOpen(false)}>Admin Dashboard</Link> // Admin link
    )}
  </>
) : (
  <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
)}


                </div>
            </div>
        </nav>
    );
};

export default Navbar;
