import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { events } from '../data/clubData';
import './EventDetail.css';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find(e => e.id === parseInt(id));
  const [activeYear, setActiveYear] = useState('2024');

  if (!event) {
    return (
      <div className="event-not-found">
        <div className="not-found-content">
          <span className="not-found-icon">😕</span>
          <h2>Oops! Event Not Found</h2>
          <p>The event you're looking for doesn't exist</p>
          <Link to="/events" className="btn-back-home">
            <span>←</span> Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const availableYears = [];
  if (event.participants2025 > 0) availableYears.push('2025');
  if (event.participants2024 > 0) availableYears.push('2024');
  if (event.participants2023 > 0) availableYears.push('2023');
  if (event.participants2022 > 0) availableYears.push('2022');

  const getCurrentYearData = () => {
    return {
      participants: event[`participants${activeYear}`] || 0,
      chiefGuests: event[`chiefGuests${activeYear}`] || [],
      winners: event[`winners${activeYear}`] || []
    };
  };

  const currentData = getCurrentYearData();

  return (
    <div className="event-detail-page">
      {/* Hero Section */}
      <div className="event-detail-hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-gradient-overlay"></div>
        <div className="container">
          <button onClick={() => navigate(-1)} className="back-button">
            <span className="back-icon">←</span>
            <span>Back</span>
          </button>
          
          <div className="event-hero-content">
            <div className="event-category-tag">{event.category}</div>
            <h1 className="event-hero-title">{event.name}</h1>
            <div className="event-hero-meta">
              <span className="meta-badge">
                <span className="meta-icon">📅</span>
                {event.date}
              </span>
              <span className="meta-badge">
                <span className="meta-icon">📂</span>
                {event.category}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="event-detail-content">
          
          {/* About Event */}
          <section className="detail-section about-event">
            <div className="section-icon">📖</div>
            <h2>About This Event</h2>
            <div className="about-content">
              <p className="event-description-full">{event.description}</p>
            </div>
          </section>

          {/* Year Tabs */}
          {availableYears.length > 1 && (
            <div className="year-tabs">
              <div className="tabs-label">
                <span className="tabs-icon">📊</span>
                Select Year:
              </div>
              <div className="year-buttons">
                {availableYears.map(year => (
                  <button
                    key={year}
                    className={`year-btn ${activeYear === year ? 'active' : ''}`}
                    onClick={() => setActiveYear(year)}
                  >
                    <span className="year-text">{year}</span>
                    <span className="year-badge">
                      {event[`participants${year}`]} Participants
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Participation Stats */}
          <section className="detail-section participation-section">
            <div className="section-header-with-icon">
              <div className="section-icon">📊</div>
              <h2>Participation Statistics - {activeYear}</h2>
            </div>
            
            <div className="participation-showcase">
              <div className="participation-main-card">
                <div className="participation-icon">👥</div>
                <div className="participation-number">
                  {currentData.participants}+
                </div>
                <div className="participation-label">Total Participants</div>
                <div className="participation-year">{activeYear}</div>
              </div>

              {availableYears.length > 1 && (
                <div className="participation-comparison">
                  <h3>Year-wise Comparison</h3>
                  <div className="comparison-bars">
                    {availableYears.map(year => {
                      const participants = event[`participants${year}`];
                      const maxParticipants = Math.max(...availableYears.map(y => event[`participants${y}`]));
                      const percentage = (participants / maxParticipants) * 100;
                      
                      return (
                        <div key={year} className="comparison-item">
                          <div className="comparison-year">{year}</div>
                          <div className="comparison-bar-container">
                            <div 
                              className="comparison-bar"
                              style={{ width: `${percentage}%` }}
                            >
                              <span className="bar-value">{participants}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Chief Guests */}
          {currentData.chiefGuests && currentData.chiefGuests.length > 0 && (
            <section className="detail-section guests-section">
              <div className="section-header-with-icon">
                <div className="section-icon">🎤</div>
                <h2>Chief Guests - {activeYear}</h2>
              </div>
              
              <div className="guests-showcase">
                {currentData.chiefGuests.map((guest, index) => (
                  <div key={index} className="guest-card-modern">
                    <div className="guest-number">#{index + 1}</div>
                    <div className="guest-avatar">
                      <span className="avatar-icon">👤</span>
                    </div>
                    <div className="guest-info">
                      <h3>{guest.name}</h3>
                      <p className="guest-designation">{guest.designation}</p>
                      <p className="guest-company">
                        <span className="company-icon">🏢</span>
                        {guest.company}
                      </p>
                    </div>
                    <div className="guest-decoration"></div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Winners Section */}
          {currentData.winners && currentData.winners.length > 0 && (
            <section className="detail-section winners-section">
              <div className="section-header-with-icon">
                <div className="section-icon">🏆</div>
                <h2>Winners - {activeYear}</h2>
              </div>

              <div className="winners-showcase">
                {currentData.winners.map((winner, index) => {
                  const medals = {
                    "1st Place": { icon: "🥇", color: "#FFD700", gradient: "linear-gradient(135deg, #FFD700, #FFA500)" },
                    "2nd Place": { icon: "🥈", color: "#C0C0C0", gradient: "linear-gradient(135deg, #C0C0C0, #808080)" },
                    "3rd Place": { icon: "🥉", color: "#CD7F32", gradient: "linear-gradient(135deg, #CD7F32, #8B4513)" },
                    "Best Project": { icon: "⭐", color: "#667eea", gradient: "linear-gradient(135deg, #667eea, #764ba2)" },
                    "Best App": { icon: "📱", color: "#667eea", gradient: "linear-gradient(135deg, #667eea, #764ba2)" }
                  };
                  
                  const medal = medals[winner.position] || medals["Best Project"];
                  
                  return (
                    <div key={index} className="winner-card-modern">
                      <div className="winner-rank-badge" style={{ background: medal.gradient }}>
                        <span className="rank-icon">{medal.icon}</span>
                        <span className="rank-text">{winner.position}</span>
                      </div>

                      <div className="winner-content">
                        <div className="winner-header">
                          <div className="team-icon">👥</div>
                          <h3>{winner.teamName}</h3>
                        </div>

                        <div className="winner-details">
                          <div className="detail-item">
                            <span className="detail-label">Team Members:</span>
                            <div className="members-list">
                              {winner.members.map((member, idx) => (
                                <span key={idx} className="member-tag">
                                  <span className="member-icon">👤</span>
                                  {member}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="detail-item">
                            <span className="detail-label">Project:</span>
                            <p className="project-name">
                              <span className="project-icon">💡</span>
                              {winner.project}
                            </p>
                          </div>

                          {winner.prize && (
                            <div className="detail-item prize-section">
                              <span className="detail-label">Prize Money:</span>
                              <div className="prize-amount">
                                <span className="prize-icon">💰</span>
                                <span className="prize-value">{winner.prize}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="winner-confetti">
                        <span>🎉</span>
                        <span>✨</span>
                        <span>🎊</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* No Data Message */}
          {currentData.winners.length === 0 && currentData.chiefGuests.length === 0 && (
            <section className="detail-section no-data-section">
              <div className="no-data-content">
                <span className="no-data-icon">📅</span>
                <h3>Event Upcoming</h3>
                <p>Winners and guest details will be updated after the event concludes</p>
              </div>
            </section>
          )}

          {/* Related Events */}
          <section className="detail-section related-events">
            <div className="section-header-with-icon">
              <div className="section-icon">🎯</div>
              <h2>More Events</h2>
            </div>
            <div className="related-events-grid">
              {events
                .filter(e => e.id !== event.id && e.category === event.category)
                .slice(0, 3)
                .map(relatedEvent => (
                  <Link 
                    key={relatedEvent.id} 
                    to={`/events/${relatedEvent.id}`}
                    className="related-event-card"
                  >
                    <div className="related-event-icon">
                      {relatedEvent.category === 'Hackathon' && '💻'}
                      {relatedEvent.category === 'Workshop' && '🎓'}
                      {relatedEvent.category === 'Competition' && '🏆'}
                      {relatedEvent.category === 'Bootcamp' && '🚀'}
                      {relatedEvent.category === 'Summit' && '📊'}
                    </div>
                    <h4>{relatedEvent.name}</h4>
                    <p>{relatedEvent.date}</p>
                    <span className="view-link">View Details →</span>
                  </Link>
                ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="detail-cta">
            <div className="cta-card">
              <h2>Want to Participate?</h2>
              <p>Join our upcoming events and be part of the innovation!</p>
              <div className="cta-buttons">
                <Link to="/events" className="cta-btn primary">
                  <span>🎯</span>
                  View All Events
                </Link>
                <Link to="/contact" className="cta-btn secondary">
                  <span>📞</span>
                  Contact Us
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;