import React, { useState } from 'react';
import './dashboard.css';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false); 

  const scrollToSection = (section) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
            //Farmers often face huge losses due to crop diseases because they cannot identify diseases early or get timely advice from agriculture experts
  return (
    <div className="dashboard-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-brand">
            <span className="brand-icon">🌾</span>
            <span className="brand-name">KisanSathi</span>
          </div>
          
          <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            <button 
              className={activeSection === 'home' ? 'nav-link active' : 'nav-link'}
              onClick={() => scrollToSection('home')}
            >
              Home
            </button>
            <button 
              className={activeSection === 'about' ? 'nav-link active' : 'nav-link'}
              onClick={() => scrollToSection('about')}
            >
              About Us
            </button>
            <button 
              className={activeSection === 'features' ? 'nav-link active' : 'nav-link'}
              onClick={() => scrollToSection('features')}
            >
              Features
            </button>
            <button 
              className={activeSection === 'contact' ? 'nav-link active' : 'nav-link'}
              onClick={() => scrollToSection('contact')}
            >
              Contact Us
            </button>
          </div>

          <div className="nav-actions">
            <button className="register-btn" onClick={() => window.location.href = '/register'}>Get Started</button>
            <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <span className="hamburger"></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="section hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">Smart Crop Disease Detection & Farmer Assistance System</h1>
            <p className="hero-subtitle">
              Empowering farmers with AI-driven technology for early disease detection, 
              real-time monitoring, and intelligent farming solutions to maximize crop yields 
              and minimize losses.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary">Get Started</button>
              <button className="btn-secondary" onClick={() => scrollToSection('about')}>Learn More</button>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-placeholder">
              <span className="placeholder-icon">🌾</span>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-container">
          <div className="stat-card">
            <h3 className="stat-number">95%+</h3>
            <p className="stat-label">Detection Accuracy</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">50+</h3>
            <p className="stat-label">Crop Diseases Identified</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">24/7</h3>
            <p className="stat-label">Real-Time Monitoring</p>
          </div>
          <div className="stat-card">
            <h3 className="stat-number">35%</h3>
            <p className="stat-label">Loss Reduction</p>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="section about-section">
        <div className="section-header">
          <h2 className="section-title">About Us</h2>
          <div className="title-underline"></div>
        </div>
        
        <div className="about-content">
          <div className="about-card">
            <div className="card-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>
              We aim to revolutionize agriculture by providing farmers with cutting-edge AI 
              technology for crop disease detection and management. Our mission is to reduce 
              crop losses, increase productivity, and promote sustainable farming practices 
              through accessible and affordable digital solutions.
            </p>
          </div>
          
          <div className="about-card">
            <div className="card-icon">👁️</div>
            <h3>Our Vision</h3>
            <p>
              To become the leading agricultural technology platform that empowers millions 
              of farmers worldwide with intelligent, data-driven insights for healthier crops 
              and better yields. We envision a future where every farmer has access to 
              expert-level crop diagnosis at their fingertips.
            </p>
          </div>
          
          <div className="about-card">
            <div className="card-icon">⚡</div>
            <h3>Our Technology</h3>
            <p>
              Our system leverages advanced Convolutional Neural Networks (CNNs), computer 
              vision, and machine learning algorithms to analyze crop images and detect diseases 
              with over 95% accuracy. We use cloud-based processing for instant results and 
              continuous learning to improve detection capabilities.
            </p>
          </div>
        </div>

        <div className="about-details">
          <h3 className="details-title">Why Choose AgroCare AI?</h3>
          <div className="details-grid">
            <div className="detail-item">
              <span className="check-icon">✓</span>
              <p>Early disease detection prevents crop loss and reduces costs by up to 35%</p>
            </div>
            <div className="detail-item">
              <span className="check-icon">✓</span>
              <p>AI-powered analysis identifies diseases across 50+ crop varieties instantly</p>
            </div>
            <div className="detail-item">
              <span className="check-icon">✓</span>
              <p>Real-time weather-based alerts and predictive analytics for disease outbreaks</p>
            </div>
            <div className="detail-item">
              <span className="check-icon">✓</span>
              <p>Expert recommendations for treatment, pesticide use, and preventive measures</p>
            </div>
            <div className="detail-item">
              <span className="check-icon">✓</span>
              <p>Mobile-friendly platform accessible anytime, anywhere with internet connection</p>
            </div>
            <div className="detail-item">
              <span className="check-icon">✓</span>
              <p>Comprehensive reports with disease severity levels and management strategies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section features-section">
        <div className="section-header">
          <h2 className="section-title">Key Features</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Comprehensive tools and intelligent features designed to support modern farming
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📸</div>
            <h3>Image-Based Detection</h3>
            <p>
              Upload or capture images of affected crops through your smartphone. Our AI 
              analyzes visual symptoms like discoloration, spots, mold, and growth abnormalities 
              to identify diseases accurately.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI-Powered Analysis</h3>
            <p>
              Advanced CNN models trained on thousands of crop images provide instant diagnosis 
              with 95%+ accuracy. The system identifies diseases like blight, rust, mildew, 
              wilt, and pest infestations.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌡️</div>
            <h3>Real-Time Monitoring</h3>
            <p>
              Continuous monitoring of environmental factors including temperature, humidity, 
              soil moisture, and pH levels. Sensor integration provides comprehensive crop 
              health insights 24/7.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚠️</div>
            <h3>Predictive Alerts</h3>
            <p>
              Weather-based disease forecasting using historical data and current conditions. 
              Receive early warnings about potential outbreaks before they spread across your fields.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💊</div>
            <h3>Treatment Recommendations</h3>
            <p>
              Get detailed, customized treatment plans including pesticide recommendations, 
              application methods, dosage information, and organic alternatives for disease 
              management.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Disease Analytics</h3>
            <p>
              Track disease patterns over time with geographical visualizations and density 
              maps. Analyze trends, severity levels, and spread patterns across different 
              regions and seasons.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">👨‍🌾</div>
            <h3>Expert Consultation</h3>
            <p>
              Connect with agricultural experts and plant pathologists through our platform. 
              Get professional advice, second opinions, and personalized farming guidance.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Mobile Accessibility</h3>
            <p>
              Access the entire system through mobile devices with offline capabilities. 
              Download reports, view history, and get instant notifications wherever you are.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Yield Optimization</h3>
            <p>
              Data-driven insights for improving crop performance, resource management, and 
              harvest timing. Optimize irrigation, fertilization, and pest control strategies.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Data Storage</h3>
            <p>
              Cloud-based storage with bank-level security for your farm data. Access 
              historical records, reports, and analytics anytime with complete data privacy.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌍</div>
            <h3>Multi-Crop Support</h3>
            <p>
              Comprehensive database covering major crops including rice, wheat, maize, cotton, 
              tomato, potato, sugarcane, and 40+ other varieties with region-specific insights.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📄</div>
            <h3>Downloadable Reports</h3>
            <p>
              Generate detailed PDF reports with disease diagnosis, symptoms, images, treatment 
              plans, and preventive measures. Share reports with experts or keep for records.
            </p>
          </div>
        </div>

        {/* How It Works */}
        <div className="how-it-works">
          <h3 className="works-title">How It Works</h3>
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <h4>Capture Image</h4>
              <p>Take a clear photo of the affected plant part using your smartphone camera</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">2</div>
              <h4>AI Analysis</h4>
              <p>Our CNN model processes the image and compares it against disease databases</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">3</div>
              <h4>Get Results</h4>
              <p>Receive instant diagnosis with disease name, severity, and symptoms</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">4</div>
              <h4>Take Action</h4>
              <p>Follow recommended treatment plans and preventive measures for your crops</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact" className="section contact-section">
        <div className="section-header">
          <h2 className="section-title">Contact Us</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Get in touch with us for support, inquiries, or partnership opportunities
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <h3>Get In Touch</h3>
            <p className="contact-description">
              We're here to help farmers succeed. Whether you have questions about our 
              technology, need technical support, or want to explore partnership opportunities, 
              our team is ready to assist you.
            </p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon">📧</div>
                <div className="info-details">
                  <h4>Email</h4>
                  <p>support@agrocareai.com</p>
                  <p>info@agrocareai.com</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">📞</div>
                <div className="info-details">
                  <h4>Phone</h4>
                  <p>Helpline: 1800-XXX-XXXX (Toll Free)</p>
                  <p>Support: +91-XXXXX-XXXXX</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">📍</div>
                <div className="info-details">
                  <h4>Address</h4>
                  <p>Agricultural Technology Hub</p>
                  <p>Bhubaneswar, Odisha, India -751001</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">⏰</div>
                <div className="info-details">
                  <h4>Support Hours</h4>
                  <p>Monday - Saturday: 9:00 AM - 7:00 PM</p>
                  <p>24/7 Emergency Support Available</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <form className="contact-form">
              <h3>Send Us a Message</h3>
              
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input 
                  type="text" 
                  id="name" 
                  placeholder="Enter your full name" 
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="Enter your email" 
                  required 
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  placeholder="Enter your phone number" 
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <select id="subject" required>
                  <option value="">Select a subject</option>
                  <option value="technical">Technical Support</option>
                  <option value="general">General Inquiry</option>
                  <option value="partnership">Partnership Opportunity</option>
                  <option value="feedback">Feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea 
                  id="message" 
                  rows="5" 
                  placeholder="Write your message here..." 
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>AgroCare AI</h4>
            <p>
              Empowering farmers with intelligent crop disease detection and management solutions 
              for sustainable agriculture.
            </p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><button onClick={() => scrollToSection('home')}>Home</button></li>
              <li><button onClick={() => scrollToSection('about')}>About Us</button></li>
              <li><button onClick={() => scrollToSection('features')}>Features</button></li>
              <li><button onClick={() => scrollToSection('contact')}>Contact</button></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Resources</h4>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#help">Help Center</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Connect With Us</h4>
            <div className="social-links">
              <a href="#facebook" className="social-icon">📘</a>
              <a href="#twitter" className="social-icon">🐦</a>
              <a href="#linkedin" className="social-icon">💼</a>
              <a href="#instagram" className="social-icon">📷</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 AgroCare AI. All rights reserved. | Designed for Indian Farmers</p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
