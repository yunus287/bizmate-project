import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


const Home = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    logout();
    
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  if (!isAuthenticated) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="nav-brand">
          <h2>BizMate</h2>
        </div>
        <div className={`nav-links ${isMenuOpen ? 'nav-links-mobile' : ''}`}>
          <a href="#dashboard" className="nav-link">Dashboard</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#profile" className="nav-link">Profile</a>
          <div className="user-menu">
            <span className="user-name">
              Welcome, {user?.fullName || user?.name || 'User'}!
            </span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
        <button className="mobile-menu-btn" onClick={toggleMenu}>
          ☰
        </button>
      </nav>

      <main className="main-content">
        <div className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to BizMate</h1>
            <p className="hero-subtitle">
              Your business companion for growth and success
            </p>
            <div className="welcome-message">
              <p>
                Hello <strong>{user?.fullName}</strong>!
                You're logged in from <strong>{user?.city}, {user?.state}</strong>
              </p>
              {user?.email && (
                <p>Contact: <strong>{user.email}</strong> | <strong>{user.mobile}</strong></p>
              )}
            </div>
            <div className="hero-stats">
              <div className="stat-card">
                <h3>10,000+</h3>
                <p>Active Users</p>
              </div>
              <div className="stat-card">
                <h3>500+</h3>
                <p>Services</p>
              </div>
              <div className="stat-card">
                <h3>24/7</h3>
                <p>Support</p>
              </div>
            </div>
          </div>
        </div>

        <section className="features-section">
          <div className="container">
            <h2 className="section-title">Our Services</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">💼</div>
                <h3>Business Consulting</h3>
                <p>Expert advice to help grow your business and achieve your goals.</p>
                <button className="feature-btn">Learn More</button>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📊</div>
                <h3>Analytics & Insights</h3>
                <p>Data-driven insights to make informed business decisions.</p>
                <button className="feature-btn">Learn More</button>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🚀</div>
                <h3>Growth Solutions</h3>
                <p>Scalable solutions to accelerate your business growth.</p>
                <button className="feature-btn">Learn More</button>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🔧</div>
                <h3>Technical Support</h3>
                <p>24/7 technical support to keep your business running smoothly.</p>
                <button className="feature-btn">Learn More</button>
              </div>
            </div>
          </div>
        </section>

        <section className="user-dashboard">
          <div className="container">
            <h2 className="section-title">Your Dashboard</h2>
            <div className="dashboard-grid">
              <div className="dashboard-card">
                <h3>Profile Information</h3>
                <div className="profile-info">
                  <p><strong>Name:</strong> {user?.fullName}</p>
                  <p><strong>Email:</strong> {user?.email}</p>
                  <p><strong>Mobile:</strong> {user?.mobile}</p>
                  <p><strong>Location:</strong> {user?.city}, {user?.state}</p>
                  <p><strong>Member Since:</strong> {
                    user?.createdAt ?
                      new Date(user.createdAt).toLocaleDateString() :
                      'Recently'
                  }</p>
                </div>
                <button className="btn-secondary">Edit Profile</button>
              </div>
              <div className="dashboard-card">
                <h3>Quick Actions</h3>
                <div className="quick-actions">
                  <button className="action-btn">View Services</button>
                  <button className="action-btn">Book Consultation</button>
                  <button className="action-btn">Support Tickets</button>
                  <button className="action-btn">Account Settings</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Transform Your Business?</h2>
              <p>Join thousands of successful businesses that trust BizMate</p>
              <div className="cta-buttons">
                <button className="btn-primary">Get Started</button>
                <button className="btn-secondary">Contact Sales</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>BizMate</h3>
              <p>Empowering businesses with innovative solutions and expert guidance.</p>
            </div>
            <div className="footer-section">
              <h4>Services</h4>
              <ul>
                <li><a href="#consulting">Consulting</a></li>
                <li><a href="#analytics">Analytics</a></li>
                <li><a href="#growth">Growth</a></li>
                <li><a href="#support">Support</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#blog">Blog</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Connect</h4>
              <div className="social-links">
                <a href="#twitter" className="social-link">Twitter</a>
                <a href="#linkedin" className="social-link">LinkedIn</a>
                <a href="#facebook" className="social-link">Facebook</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 BizMate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
