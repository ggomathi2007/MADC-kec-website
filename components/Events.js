import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { events } from '../data/clubData';
import './Events.css';

const Events = () => {
  const [filter, setFilter] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  
  const categories = ['All', ...new Set(events.map(event => event.category))];
  
  const filteredEvents = filter === 'All' 
    ? events 
    : events.filter(event => event.category === filter);

  // Get category icon
  const getCategoryIcon = (category) => {
    const icons = {
      'Hackathon': '💻',
      'Workshop': '🎓',
      'Competition': '🏆',
      'Bootcamp': '🚀',
      'Summit': '📊'
    };
    return icons[category] || '🎯';
  };

  return (
    <div className="events-page">
      {/* Hero Section */}
      <div className="events-hero">
        <div className="events-hero-bg">
          <div className="hero-particle particle-1"></div>
          <div className="hero-particle particle-2"></div>
          <div className="hero-particle particle-3"></div>
          <div className="hero-particle particle-4"></div>
        </div>
        <div className="events-hero-content">
          <span className="events-badge">
            <span>🎯</span>
            Our Events
          </span>
          <h1>Explore Our Events</h1>
          <p>Workshops, Hackathons, Competitions & More</p>
          
          {/* Stats */}
          <div className="events-stats">
            <div className="event-stat-item">
              <div className="stat-number">{events.length}+</div>
              <div className="stat-label">Events</div>
            </div>
            <div className="event-stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Participants</div>
            </div>
            <div className="event-stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Winners</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Filter & View Controls */}
        <div className="events-controls">
          <div className="filter-section">
            <div className="filter-label">
              <span className="filter-icon">🔍</span>
              Filter by Category:
            </div>
            <div className="filter-buttons">
              {categories.map(category => (
                <button
                  key={category}
                  className={`filter-btn ${filter === category ? 'active' : ''}`}
                  onClick={() => setFilter(category)}
                >
                  {category !== 'All' && <span>{getCategoryIcon(category)}</span>}
                  {category}
                  {filter === category && (
                    <span className="filter-count">{filteredEvents.length}</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="view-controls">
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              ⊞
            </button>
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
              title="List View"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Events Grid/List */}
        <div className={`events-container ${viewMode}`}>
          {filteredEvents.length === 0 ? (
            <div className="no-events">
              <span className="no-events-icon">😕</span>
              <h3>No events found</h3>
              <p>Try selecting a different category</p>
            </div>
          ) : (
            filteredEvents.map((event, index) => (
              <div 
                key={event.id} 
                className="event-card-main"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="event-card-ribbon">
                  <span>{event.category}</span>
                </div>
                
                <div className="event-card-header">
                  <div className="event-icon-large">
                    {getCategoryIcon(event.category)}
                  </div>
                  <h3>{event.name}</h3>
                </div>

                <div className="event-card-body">
                  <div className="event-date-card">
                    <span className="date-icon">📅</span>
                    <span>{event.date}</span>
                  </div>
                  
                  <p className="event-description">{event.shortDescription}</p>

                  <div className="event-stats-row">
                    <div className="stat-badge">
                      <span className="stat-icon">👥</span>
                      <span className="stat-text">
                        {event.participants2025 || event.participants2024 || 0}+ Participants
                      </span>
                    </div>
                    {(event.winners2024?.length > 0 || event.winners2023?.length > 0) && (
                      <div className="stat-badge">
                        <span className="stat-icon">🏆</span>
                        <span className="stat-text">Winners Declared</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="event-card-footer">
                  <Link to={`/events/${event.id}`} className="event-details-btn">
                    <span>View Full Details</span>
                    <span className="btn-arrow">→</span>
                  </Link>
                </div>

                {/* Decorative Elements */}
                <div className="card-glow-effect"></div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* CTA Section */}
      <section className="events-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Want to Participate?</h2>
            <p>Join our upcoming events and showcase your skills!</p>
            <Link to="/contact" className="cta-btn">
              <span>✨</span>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;