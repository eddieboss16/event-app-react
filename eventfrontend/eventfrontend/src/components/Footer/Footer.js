import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-logo">
                    <span>Etze</span>
                </div>
                <div className="footer-links">
                    <span>About Us</span>
                    <span>Contact Us</span>
                    <span>Privacy</span>
                    <span>Terms and Conditions</span>
                </div>
                <div className="footer-social">
                    <span aria-label="Facebook">📘</span>
                    <span aria-label="Twitter">🐦</span>
                    <span aria-label="Instagram">📸</span>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2025 Etze. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
