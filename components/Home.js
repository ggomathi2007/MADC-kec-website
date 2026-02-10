import React from 'react';
import { Link } from 'react-router-dom';
import { clubInfo, achievements, events } from '../data/clubData';
import './Home.css';

const Home = () => {
  const upcomingEvents = events.slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section - வெற்றிகரமான intro */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
          </div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">⚡</span>
            <span>Welcome to MADC</span>
          </div>
          <h1 className="hero-title">
            Mobile Application<br />
            <span className="gradient-text">Development Club</span>
          </h1>
          <p className="hero-subtitle">Kongu Engineering College</p>
          <p className="hero-description">
            Building the future of mobile technology through innovation, 
            collaboration, and cutting-edge development practices
          </p>
          <div className="hero-buttons">
            <Link to="/events" className="btn btn-primary">
              <span className="btn-icon">🚀</span>
              Explore Events
            </Link>
            <Link to="/team" className="btn btn-secondary">
              <span className="btn-icon">👥</span>
              Meet Our Team
            </Link>
          </div>
          
          {/* Stats in Hero */}
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="stat-number">500+</div>
              <div className="stat-label">Members</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">Events</div>
            </div>
            <div className="hero-stat">
              <div className="stat-number">100+</div>
              <div className="stat-label">Projects</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Why Choose MADC?</span>
            <h2 className="section-title">What We Offer</h2>
            <p className="section-description">
              Join India's most innovative mobile development community
            </p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon blue">
                <span>💡</span>
              </div>
              <h3>Innovation Hub</h3>
              <p>Work on cutting-edge mobile technologies and real-world projects that make a difference</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon purple">
                <span>🎯</span>
              </div>
              <h3>Skill Development</h3>
              <p>Learn from industry experts through workshops, bootcamps, and hands-on training sessions</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon green">
                <span>🏆</span>
              </div>
              <h3>Competitions</h3>
              <p>Participate in hackathons and win exciting prizes while building your portfolio</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon orange">
                <span>🤝</span>
              </div>
              <h3>Networking</h3>
              <p>Connect with like-minded developers and industry professionals</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon pink">
                <span>📱</span>
              </div>
              <h3>Latest Tech</h3>
              <p>Stay updated with Flutter, React Native, Swift, Kotlin, and emerging technologies</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon teal">
                <span>🌟</span>
              </div>
              <h3>Career Growth</h3>
              <p>Build industry-ready skills and get placement opportunities with top companies</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-left">
              <span className="section-badge">About MADC</span>
              <h2 className="section-title">Transforming Ideas Into Reality</h2>
              <p className="about-text">
                The Mobile Application Development Club (MADC) is a vibrant community of passionate 
                developers, designers, and innovators at Kongu Engineering College. Since {clubInfo.established}, 
                we've been at the forefront of mobile technology education.
              </p>
              <div className="about-mission">
                <div className="mission-item">
                  <div className="mission-icon">🎯</div>
                  <div>
                    <h4>Our Mission</h4>
                    <p>{clubInfo.mission}</p>
                  </div>
                </div>
                <div className="mission-item">
                  <div className="mission-icon">🚀</div>
                  <div>
                    <h4>Our Vision</h4>
                    <p>{clubInfo.vision}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="about-right">
              <div className="about-image-grid">
                <div className="about-image-card card-1">
                  <div className="image-content">
                    <span className="image-icon">📱</span>
                    <h4>Mobile First</h4>
                  </div>
                </div>
                <div className="about-image-card card-2">
                  <div className="image-content">
                    <span className="image-icon">💻</span>
                    <h4>Code & Create</h4>
                  </div>
                </div>
                <div className="about-image-card card-3">
                  <div className="image-content">
                    <span className="image-icon">🎨</span>
                    <h4>Design Thinking</h4>
                  </div>
                </div>
                <div className="about-image-card card-4">
                  <div className="image-content">
                    <span className="image-icon">🔥</span>
                    <h4>Innovation</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="events-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Events</span>
            <h2 className="section-title">Upcoming Events & Activities</h2>
            <p className="section-description">
              Join our exciting workshops, hackathons, and tech talks
            </p>
          </div>
          
          <div className="events-grid">
            {upcomingEvents.map(event => (
              <div key={event.id} className="event-card-home">
                <div className="event-card-header">
                  <span className="event-category-badge">{event.category}</span>
                </div>
                <div className="event-card-body">
                  <h3>{event.name}</h3>
                  <p className="event-date">
                    <span className="date-icon">📅</span>
                    {event.date}
                  </p>
                  <p className="event-desc">{event.shortDescription}</p>
                  <div className="event-meta">
                    <span className="meta-badge">
                      <span>👥</span>
                      {event.participants2024 || event.participants2025 || 0}+ Participants
                    </span>
                  </div>
                </div>
                <div className="event-card-footer">
                  <Link to={`/events/${event.id}`} className="event-link">
                    View Details
                    <span className="arrow">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/events" className="btn btn-primary btn-large">
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="achievements-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Achievements</span>
            <h2 className="section-title">Our Journey of Excellence</h2>
          </div>
          
          <div className="achievements-timeline">
            {achievements.map((achievement, index) => (
              <div key={index} className="timeline-item" data-index={index + 1}>
                <div className="timeline-content">
                  <div className="timeline-year">{achievement.year}</div>
                  <h3>{achievement.title}</h3>
                  <p>{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="tech-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Technologies</span>
            <h2 className="section-title">What We Work With</h2>
          </div>
          
          <div className="tech-grid">
            <div className="tech-card">
              <div className="tech-icon">📱</div>
              <h4>Flutter</h4>
            </div>
            <div className="tech-card">
              <div className="tech-icon">⚛️</div>
              <h4>React Native</h4>
            </div>
            <div className="tech-card">
              <div className="tech-icon">🍎</div>
              <h4>iOS/Swift</h4>
            </div>
            <div className="tech-card">
              <div className="tech-icon">🤖</div>
              <h4>Android/Kotlin</h4>
            </div>
            <div className="tech-card">
              <div className="tech-icon">🔥</div>
              <h4>Firebase</h4>
            </div>
            <div className="tech-card">
              <div className="tech-icon">🧠</div>
              <h4>AI/ML</h4>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Build Amazing Apps?</h2>
            <p>Join our community of innovators and start your mobile development journey today!</p>
            <Link to="/contact" className="btn btn-cta">
              <span className="btn-icon">✨</span>
              Get Started Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;