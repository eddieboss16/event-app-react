import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import FilterCategory from '../../components/FilterCategory/FilterCategory';
import EventCard from '../../components/EventCard/EventCard';
import './HomePage.css';

const HomePage = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [pastEvents, setPastEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [wordIndex, setWordIndex] = useState(0);

  const words = useMemo(() => ['Concerts', 'Conferences', 'Sports', 'Courses','Comedy','Festivals','Music','Technology','Business'], []);

  const fetchEvents = async (category) => {
    setLoading(true);
    setError(null);

    try {
      const [upcomingResponse, pastResponse] = await Promise.all([
        axios.get('http://localhost:8000/api/events/upcoming', {
          params: { category: category === 'All' ? '' : category },
        }),
        axios.get('http://localhost:8000/api/events/past', {
          params: { category: category === 'All' ? '' : category },
        }),
      ]);

      setUpcomingEvents(upcomingResponse.data);
      setPastEvents(pastResponse.data);
    } catch (err) {
      setError('Failed to fetch events.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents(selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2000); // Change every 2 seconds
    return () => clearInterval(interval);
  }, [words]);

  const handleFilterChange = (category) => {
    setSelectedCategory(category);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="home-page">
      <FilterCategory onFilterChange={handleFilterChange} />
      
      {/* Conditionally render Hero Section based on selected category */}
      {selectedCategory === 'All' && (
        <section className="hero-section">
          <div className="hero-text">
            <p className="hero-intro">All the fun starts here</p>
            <h1 className="hero-main">Discover</h1>
            <h2 className="hero-dynamic">
              <span>{words[wordIndex]}</span>
               | around you
            </h2>
          </div>
        </section>
      )}

      {/* Upcoming Events */}
      <section className="event-section">
        <h1>Upcoming Events</h1>
        <div className="event-grid">
          {upcomingEvents.length > 0 ? (
            upcomingEvents.map((event) => (
              <EventCard
                key={event._id}
                id={event._id}
                title={event.title}
                date={new Date(event.date).toLocaleDateString()}
                time={event.time}
                venue={event.venue}
                image={event.picture}
              />
            ))
          ) : (
            <p className="no-events">No upcoming events found for "{selectedCategory}".</p>
          )}
        </div>
      </section>

      {/* Past Events */}
      <section className="event-section">
        <h1>Past Events</h1>
        <div className="event-grid">
          {pastEvents.length > 0 ? (
            pastEvents.map((event) => (
              <EventCard
                key={event._id}
                id={event._id}
                title={event.title}
                date={new Date(event.date).toLocaleDateString()}
                time={event.time}
                venue={event.venue}
                image={event.picture}
                isPastEvent={true}  // Pass true for past events
              />
            ))
          ) : (
            <p className="no-events">No past events found for "{selectedCategory}".</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
