// Help.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Help.css";

const Help = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("faq");
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const faqData = [
    {
      id: 1,
      question: "How do I scan my crops for disease detection?",
      answer: "To scan your crops, go to the Dashboard and click the 'Start Scan' button. Make sure you have good lighting and focus the camera on the affected leaves. The AI will analyze the image and provide a diagnosis within seconds."
    },
    {
      id: 2,
      question: "What types of crops does KisanSathi support?",
      answer: "KisanSathi currently supports major crops including Rice, Wheat, Tomato, Potato, Cotton, Sugarcane, and Corn. We're continuously adding support for more crops in our updates."
    },
    {
      id: 3,
      question: "How accurate is the disease detection?",
      answer: "Our AI model has an accuracy rate of 92-95% for common crop diseases. However, for critical decisions, we recommend consulting with agricultural experts through our chat feature."
    },
    {
      id: 4,
      question: "Can I use KisanSathi offline?",
      answer: "Basic features like viewing saved reports work offline, but crop scanning and real-time weather updates require an active internet connection."
    },
    {
      id: 5,
      question: "How do I contact agricultural experts?",
      answer: "Go to the 'Chat with Expert' section from the main menu. You can choose from certified agronomists and get real-time advice for your farming challenges."
    }
  ];

  const contactMethods = [
    {
      icon: "💬",
      title: "Live Chat",
      description: "Chat with our support team in real-time",
      availability: "Available 24/7",
      action: "Start Chat"
    },
    {
      icon: "📞",
      title: "Helpline",
      description: "Call our agricultural experts",
      phone: "+1-800-KISAN-SA",
      availability: "6 AM - 10 PM IST",
      action: "Call Now"
    },
    {
      icon: "📧",
      title: "Email Support",
      description: "Send us your queries via email",
      email: "support@kisansathi.com",
      availability: "Response within 4 hours",
      action: "Send Email"
    },
    {
      icon: "🆘",
      title: "Emergency Support",
      description: "For critical crop disease outbreaks",
      phone: "+1-800-EMERGENCY",
      availability: "24/7 Emergency Line",
      action: "Emergency Help"
    }
  ];

  const videoTutorials = [
    {
      title: "Getting Started with Crop Scanning",
      duration: "2:30",
      thumbnail: "🎥",
      description: "Learn how to properly scan your crops for accurate disease detection"
    },
    {
      title: "Understanding Weather Analytics",
      duration: "4:15",
      thumbnail: "🎥",
      description: "Make the most of weather forecasts and crop recommendations"
    },
    {
      title: "Market Price Analysis Guide",
      duration: "3:45",
      thumbnail: "🎥",
      description: "Learn how to track and analyze crop market prices"
    },
    {
      title: "Expert Chat Features",
      duration: "2:10",
      thumbnail: "🎥",
      description: "How to effectively communicate with agricultural experts"
    }
  ];

  const toggleQuestion = (id) => {
    setActiveQuestion(activeQuestion === id ? null : id);
  };

  const filteredFAQs = faqData.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="help-container">
      {/* Sidebar */}
      <aside className="help-sidebar">
        <div className="sidebar-header">
          <div className="logo-container" onClick={() => navigate("/")}>
            <div className="logo-icon">🌾</div>
            <h2 className="sidebar-logo">KisanSathi</h2>
          </div>
        </div>
        
        <nav className="help-nav">
          <div 
            className={`nav-item ${activeTab === "faq" ? "active" : ""}`}
            onClick={() => setActiveTab("faq")}
          >
            <span className="nav-icon">❓</span>
            <span className="nav-text">FAQ</span>
          </div>
          <div 
            className={`nav-item ${activeTab === "contact" ? "active" : ""}`}
            onClick={() => setActiveTab("contact")}
          >
            <span className="nav-icon">📞</span>
            <span className="nav-text">Contact Support</span>
          </div>
          <div 
            className={`nav-item ${activeTab === "tutorials" ? "active" : ""}`}
            onClick={() => setActiveTab("tutorials")}
          >
            <span className="nav-icon">🎥</span>
            <span className="nav-text">Video Tutorials</span>
          </div>
          <div 
            className={`nav-item ${activeTab === "guides" ? "active" : ""}`}
            onClick={() => setActiveTab("guides")}
          >
            <span className="nav-icon">📚</span>
            <span className="nav-text">User Guides</span>
          </div>
        </nav>

        <div className="quick-help-section">
          <h4>Quick Help</h4>
          <button className="quick-help-btn" onClick={() => navigate("/Dashboard")}>
            <span>📊</span>
            Back to Dashboard
          </button>
          <button className="quick-help-btn" onClick={() => navigate("/Profile")}>
            <span>👤</span>
            Profile Settings
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="help-main-content">
        {/* Header */}
        <header className="help-header">
          <div className="header-content">
            <h1>Help & Support Center</h1>
            <p>Get assistance with KisanSathi features and farming solutions</p>
          </div>
          <div className="header-actions">
            <button className="emergency-btn" onClick={() => setActiveTab("contact")}>
              🆘 Emergency Help
            </button>
          </div>
        </header>

        {/* Search Section */}
        <section className="search-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search for help articles, FAQs, or issues..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="help-search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
        </section>

        {/* FAQ Section */}
        {activeTab === "faq" && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Frequently Asked Questions</h2>
              <p>Find quick answers to common questions</p>
            </div>
            
            <div className="faq-container">
              {filteredFAQs.map((faq) => (
                <div 
                  key={faq.id} 
                  className={`faq-item ${activeQuestion === faq.id ? "active" : ""}`}
                >
                  <div 
                    className="faq-question"
                    onClick={() => toggleQuestion(faq.id)}
                  >
                    <span className="question-text">{faq.question}</span>
                    <span className="toggle-icon">
                      {activeQuestion === faq.id ? "➖" : "➕"}
                    </span>
                  </div>
                  {activeQuestion === faq.id && (
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filteredFAQs.length === 0 && (
              <div className="no-results">
                <div className="no-results-icon">🔍</div>
                <h3>No results found</h3>
                <p>Try searching with different keywords or contact our support team</p>
              </div>
            )}
          </div>
        )}

        {/* Contact Support Section */}
        {activeTab === "contact" && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Contact Our Support Team</h2>
              <p>Choose your preferred method to get help</p>
            </div>

            <div className="contact-methods-grid">
              {contactMethods.map((method, index) => (
                <div key={index} className="contact-card">
                  <div className="contact-icon">{method.icon}</div>
                  <div className="contact-info">
                    <h3>{method.title}</h3>
                    <p>{method.description}</p>
                    {method.phone && <div className="contact-detail">📞 {method.phone}</div>}
                    {method.email && <div className="contact-detail">📧 {method.email}</div>}
                    <div className="availability">{method.availability}</div>
                  </div>
                  <button className="contact-action-btn">
                    {method.action}
                  </button>
                </div>
              ))}
            </div>

            <div className="support-form-section">
              <h3>Send us a Message</h3>
              <form className="support-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name</label>
                    <input type="text" placeholder="Enter your full name" />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="Enter your email" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input type="text" placeholder="Brief description of your issue" />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea 
                    placeholder="Describe your issue in detail..." 
                    rows="5"
                  ></textarea>
                </div>
                <button type="submit" className="submit-form-btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Video Tutorials Section */}
        {activeTab === "tutorials" && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Video Tutorials</h2>
              <p>Learn how to use KisanSathi with step-by-step video guides</p>
            </div>

            <div className="tutorials-grid">
              {videoTutorials.map((tutorial, index) => (
                <div key={index} className="tutorial-card">
                  <div className="tutorial-thumbnail">
                    {tutorial.thumbnail}
                    <div className="video-duration">{tutorial.duration}</div>
                    <button className="play-button">▶</button>
                  </div>
                  <div className="tutorial-info">
                    <h3>{tutorial.title}</h3>
                    <p>{tutorial.description}</p>
                    <button className="watch-btn">Watch Now</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="learning-path">
              <h3>Learning Path</h3>
              <div className="path-steps">
                <div className="path-step completed">
                  <div className="step-number">1</div>
                  <div className="step-info">
                    <h4>Basic Setup</h4>
                    <p>Get started with KisanSathi</p>
                  </div>
                </div>
                <div className="path-step active">
                  <div className="step-number">2</div>
                  <div className="step-info">
                    <h4>Crop Scanning</h4>
                    <p>Learn disease detection</p>
                  </div>
                </div>
                <div className="path-step">
                  <div className="step-number">3</div>
                  <div className="step-info">
                    <h4>Advanced Features</h4>
                    <p>Master analytics and reports</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* User Guides Section */}
        {activeTab === "guides" && (
          <div className="tab-content">
            <div className="section-header">
              <h2>User Guides & Documentation</h2>
              <p>Comprehensive guides for all KisanSathi features</p>
            </div>

            <div className="guides-categories">
              <div className="guide-category">
                <h3>📱 Getting Started</h3>
                <ul className="guide-list">
                  <li>App Installation & Setup</li>
                  <li>Creating Your Farmer Profile</li>
                  <li>Navigating the Dashboard</li>
                  <li>Basic Settings Configuration</li>
                </ul>
              </div>
              <div className="guide-category">
                <h3>🌾 Crop Management</h3>
                <ul className="guide-list">
                  <li>Crop Disease Detection Guide</li>
                  <li>Scanning Best Practices</li>
                  <li>Understanding Diagnosis Reports</li>
                  <li>Treatment Recommendations</li>
                </ul>
              </div>
              <div className="guide-category">
                <h3>📊 Analytics & Reports</h3>
                <ul className="guide-list">
                  <li>Weather Analytics Guide</li>
                  <li>Market Price Tracking</li>
                  <li>Crop Health Monitoring</li>
                  <li>Generating Farm Reports</li>
                </ul>
              </div>
              <div className="guide-category">
                <h3>💬 Expert Features</h3>
                <ul className="guide-list">
                  <li>Chat with Agricultural Experts</li>
                  <li>Emergency Support Guide</li>
                  <li>Community Features</li>
                  <li>Knowledge Base Access</li>
                </ul>
              </div>
            </div>

            <div className="download-section">
              <h3>Download Resources</h3>
              <div className="download-cards">
                <div className="download-card">
                  <div className="download-icon">📄</div>
                  <div className="download-info">
                    <h4>User Manual PDF</h4>
                    <p>Complete guide to all features</p>
                  </div>
                  <button className="download-btn">Download</button>
                </div>
                <div className="download-card">
                  <div className="download-icon">🖼️</div>
                  <div className="download-info">
                    <h4>Crop Disease Reference</h4>
                    <p>Visual guide to common diseases</p>
                  </div>
                  <button className="download-btn">Download</button>
                </div>
                <div className="download-card">
                  <div className="download-icon">📋</div>
                  <div className="download-info">
                    <h4>Quick Start Checklist</h4>
                    <p>Step-by-step setup guide</p>
                  </div>
                  <button className="download-btn">Download</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Support Banner */}
        <div className="support-banner">
          <div className="banner-content">
            <div className="banner-icon">💬</div>
            <div className="banner-text">
              <h3>Still need help?</h3>
              <p>Our support team is ready to assist you</p>
            </div>
          </div>
          <button 
            className="banner-action-btn"
            onClick={() => setActiveTab("contact")}
          >
            Get Help Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Help;