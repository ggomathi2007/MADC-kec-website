import React, { useState } from 'react';
import { staff, studentTeam } from '../data/clubData';
import './Team.css';

const Team = () => {
  const [activeTab, setActiveTab] = useState('leadership');

  return (
    <div className="team-page">
      {/* Hero Section */}
      <div className="team-hero">
        <div className="team-hero-background">
          <div className="hero-shape shape-1"></div>
          <div className="hero-shape shape-2"></div>
          <div className="hero-shape shape-3"></div>
        </div>
        <div className="team-hero-content">
          <span className="hero-badge">
            <span className="badge-icon">👥</span>
            Meet The Team
          </span>
          <h1>The Minds Behind MADC</h1>
          <p>Passionate individuals driving innovation in mobile development</p>
        </div>
      </div>

      <div className="container">
        {/* Tab Navigation */}
        <div className="team-tabs">
          <button 
            className={`tab-btn ${activeTab === 'leadership' ? 'active' : ''}`}
            onClick={() => setActiveTab('leadership')}
          >
            <span className="tab-icon">👔</span>
            Leadership
          </button>
          <button 
            className={`tab-btn ${activeTab === 'staff' ? 'active' : ''}`}
            onClick={() => setActiveTab('staff')}
          >
            <span className="tab-icon">👨‍🏫</span>
            Staff Coordinators
          </button>
          <button 
            className={`tab-btn ${activeTab === 'students' ? 'active' : ''}`}
            onClick={() => setActiveTab('students')}
          >
            <span className="tab-icon">🎓</span>
            Student Team
          </button>
        </div>

        {/* Leadership Section */}
        {activeTab === 'leadership' && (
          <section className="team-section fade-in">
            <div className="section-header">
              <h2>Our Leadership</h2>
              <p>Guided by excellence and driven by vision</p>
            </div>
            
            <div className="leadership-grid">
              <div className="leader-card gold">
                <div className="card-glow"></div>
                <div className="leader-badge">Chief Patron</div>
                <div className="leader-icon">🏆</div>
                <h3>Thiru. E.R.K. Krishnan</h3>
                <p className="leader-title">M.Com</p>
                <p className="leader-role">Correspondent</p>
                <div className="leader-quote">
                  "Empowering students to achieve technological excellence"
                </div>
              </div>

              <div className="leader-card silver">
                <div className="card-glow"></div>
                <div className="leader-badge">Patron</div>
                <div className="leader-icon">🎖️</div>
                <h3>{staff.patron.name}</h3>
                <p className="leader-title">{staff.patron.qualification}</p>
                <p className="leader-role">{staff.patron.designation}</p>
                <div className="leader-quote">
                  "Building tomorrow's innovators today"
                </div>
              </div>

              <div className="leader-card bronze">
                <div className="card-glow"></div>
                <div className="leader-badge">President</div>
                <div className="leader-icon">👨‍💼</div>
                <h3>{staff.president.name}</h3>
                <p className="leader-title">{staff.president.qualification}</p>
                <p className="leader-role">{staff.president.designation}</p>
                <div className="leader-quote">
                  "Leading with innovation and dedication"
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Staff Coordinators - NO IMAGES */}
        {activeTab === 'staff' && (
          <section className="team-section fade-in">
            <div className="section-header">
              <h2>Staff Coordinators</h2>
              <p>Mentoring the next generation of developers</p>
            </div>
            
            <div className="staff-grid-no-image">
              {staff.incharge.map((member, index) => (
                <div key={index} className="staff-card-no-image">
                  <div className="staff-number">#{index + 1}</div>
                  <div className="staff-avatar-large">
                    <span className="avatar-text">{member.name.split(' ').map(n => n.charAt(0)).join('').slice(0, 2)}</span>
                  </div>
                  <div className="staff-details">
                    <h3>{member.name}</h3>
                    <p className="staff-designation-badge">{member.designation}</p>
                    <p className="staff-department-badge">
                      <span className="dept-icon">🏢</span>
                      {member.department}
                    </p>
                    <div className="staff-contact-grid">
                      <a href={`mailto:${member.email}`} className="contact-btn-staff">
                        <span className="contact-icon-staff">📧</span>
                        <span className="contact-text">{member.email}</span>
                      </a>
                      <a href={`tel:${member.phone}`} className="contact-btn-staff">
                        <span className="contact-icon-staff">📞</span>
                        <span className="contact-text">{member.phone}</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Student Team - Already NO IMAGES */}
        {activeTab === 'students' && (
          <section className="team-section fade-in">
            <div className="section-header">
              <h2>Student Leadership</h2>
              <p>Driving the club's vision and activities</p>
            </div>

            {/* Secretary */}
            <div className="secretary-section">
              <div className="secretary-card-no-image">
                <div className="secretary-bg-gradient"></div>
                <div className="secretary-crown">👑</div>
                <div className="secretary-avatar">
                  {studentTeam.secretary.name.charAt(0)}
                </div>
                <div className="secretary-info">
                  <div className="role-badge secretary">Secretary</div>
                  <h3>{studentTeam.secretary.name}</h3>
                  <p className="student-year">{studentTeam.secretary.year} Year - {studentTeam.secretary.department}</p>
                  <div className="contact-buttons">
                    <a href={`mailto:${studentTeam.secretary.email}`} className="contact-btn">
                      <span>📧</span>
                      {studentTeam.secretary.email}
                    </a>
                    <a href={`tel:${studentTeam.secretary.phone}`} className="contact-btn">
                      <span>📞</span>
                      {studentTeam.secretary.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Joint Secretaries */}
            <div className="subsection">
              <h3 className="subsection-title">
                <span className="title-icon">🤝</span>
                Joint Secretaries
              </h3>
              <div className="student-grid">
                {studentTeam.jointSecretaries.map((member, index) => (
                  <div key={index} className="student-card-no-image">
                    <div className="student-avatar-large">
                      {member.name.split(' ').map(n => n.charAt(0)).join('')}
                    </div>
                    <h4>{member.name}</h4>
                    <p className="student-year">{member.year} - {member.department}</p>
                    <div className="student-contact-info">
                      <a href={`mailto:${member.email}`} className="contact-link">
                        <span>📧</span> {member.email}
                      </a>
                      <a href={`tel:${member.phone}`} className="contact-link">
                        <span>📞</span> {member.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Treasurer */}
            <div className="subsection">
              <h3 className="subsection-title">
                <span className="title-icon">💰</span>
                Treasurer
              </h3>
              <div className="treasurer-card-no-image">
                <div className="treasurer-bg-gradient"></div>
                <div className="treasurer-avatar">
                  {studentTeam.treasurer.name.charAt(0)}
                </div>
                <h3>{studentTeam.treasurer.name}</h3>
                <p className="student-year">{studentTeam.treasurer.year} Year - {studentTeam.treasurer.department}</p>
                <div className="contact-buttons small">
                  <a href={`mailto:${studentTeam.treasurer.email}`} className="contact-btn">
                    <span>📧</span> Email
                  </a>
                  <a href={`tel:${studentTeam.treasurer.phone}`} className="contact-btn">
                    <span>📞</span> Call
                  </a>
                </div>
              </div>
            </div>

            {/* Joint Treasurers */}
            <div className="subsection">
              <h3 className="subsection-title">
                <span className="title-icon">💼</span>
                Joint Treasurers
              </h3>
              <div className="members-grid">
                {studentTeam.jointTreasurers.map((member, index) => (
                  <div key={index} className="member-card-simple">
                    <div className="member-avatar">
                      {member.name.charAt(0)}
                    </div>
                    <h4>{member.name}</h4>
                    <p className="student-year">{member.year} - {member.department}</p>
                    <a href={`mailto:${member.email}`} className="email-link">
                      📧 {member.email}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Secretaries */}
            <div className="subsection">
              <h3 className="subsection-title">
                <span className="title-icon">✨</span>
                Additional Secretaries
              </h3>
              <div className="additional-secretaries-grid">
                {studentTeam.additionalSecretaries.map((member, index) => (
                  <div key={index} className="additional-card">
                    <div className="additional-avatar">
                      {member.name.split(' ').map(n => n.charAt(0)).join('').slice(0, 2)}
                    </div>
                    <div className="additional-info">
                      <h4>{member.name}</h4>
                      <p>{member.year} - {member.department}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Team;