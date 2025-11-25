import React from 'react';
import './AboutUsPage.css';

const AboutUsPage = () => {
    return (
        <div className="about-us-container">
            <div className="about-us-content">
                <h1 className="about-title">About Us</h1>
                <p className="about-description">
                    <strong>ETZE</strong> is revolutionizing event ticketing in Africa by making it 
                    easier, faster, and more convenient to buy and sell tickets. Whether you're looking for a thrilling 
                    <strong> sports event, concert, family-friendly show, or an inspiring religious gathering</strong>, our platform 
                    provides a seamless experience tailored to your needs.
                </p>

                <h2 className="section-title">Our Mission</h2>
                <p className="about-text">
                    We aim to transform the event culture in Africa by providing a <strong>hassle-free, secure, and efficient</strong> 
                    ticketing platform. Our goal is to connect event organizers and attendees with a smooth, reliable, and user-friendly system.
                </p>

                <h2 className="section-title">What We Offer</h2>
                <ul className="offer-list">
                    <li>✅ <strong>Discover Events</strong> – Find the best events happening near you.</li>
                    <li>✅ <strong>Buy & Sell Tickets</strong> – A simple and secure ticketing solution for attendees and organizers.</li>
                    <li>✅ <strong>Seamless Experience</strong> – Enjoy quick access to events with digital tickets.</li>
                    <li>✅ <strong>Diverse Categories</strong> – From sports to festivals, brunches, and charity events.</li>
                </ul>

                <h2 className="section-title">Event Categories We Cover</h2>
                <div className="event-categories">
                    <div className="category">🎭 Arts & Gallery</div>
                    <div className="category">🎤 Concerts</div>
                    <div className="category">🎪 Festivals & Holidays</div>
                    <div className="category">🏟 Sports & Outdoor</div>
                    <div className="category">🎬 Kids Entertainment</div>
                    <div className="category">🙏 Religious Activities</div>
                    <div className="category">🍽 Brunch & Breakfast</div>
                    <div className="category">😂 Comedy Shows</div>
                    <div className="category">🎭 Special Shows (Churchill Show, Sunset GT, etc.)</div>
                </div>

                <h2 className="section-title">Why Choose Us?</h2>
                <ul className="why-choose-list">
                    <li>🚀 <strong>Convenience</strong> – Book tickets anytime, anywhere.</li>
                    <li>🔒 <strong>Security</strong> – Secure transactions and verified events.</li>
                    <li>🎟 <strong>Instant Access</strong> – Get digital tickets without the wait.</li>
                    <li>📢 <strong>For Organizers</strong> – An easy-to-use platform to manage and sell tickets efficiently.</li>
                </ul>

                <p className="closing-text">
                    At <strong>ETZE</strong>, we are <strong>more than just a ticketing platform</strong>—we are creating 
                    a <strong>vibrant event culture</strong> where experiences matter.  
                    <br/><br/>
                    <strong>Join us today and be part of the movement! 🚀✨</strong>
                </p>
            </div>
        </div>
    );
};

export default AboutUsPage;
