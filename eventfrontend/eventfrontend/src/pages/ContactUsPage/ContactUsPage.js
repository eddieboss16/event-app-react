import React, { useState } from 'react';
import './ContactUsPage.css';

const ContactUsPage = () => {
    const [isCardVisible, setIsCardVisible] = useState(true);

    const handleClose = () => {
        setIsCardVisible(false);  // Close the card
    };

    if (!isCardVisible) return null;  // Do not render anything if the card is hidden

    return (
        <div>
            <div className="contact-us-card">
                <div className="etze-logo">ETZE</div>  {/* Logo aligned to the left */}
                <div className="card-content">
                    <div className="contact-title">CONTACT US</div>
                    <div className="phone-icon">📞</div>
                    <div className="contact-info">Tel: 254796714901</div>
                </div> <br></br>
                <button className="close-btn" onClick={handleClose}>Close</button>
            </div>
        </div>
    );
};

export default ContactUsPage;
