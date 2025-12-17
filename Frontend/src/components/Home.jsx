import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const HomeDashboard = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "Farmer";
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  // Start camera
  const startCamera = async () => {
    try {
      setShowCamera(true);
      setScanning(true);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment" } 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
      alert("Unable to access camera. Please check permissions.");
      setShowCamera(false);
      setScanning(false);
    }
  };

  // Capture image
  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      const imageData = canvas.toDataURL('image/png');
      setCapturedImage(imageData);
      stopCamera();
      setScanning(false);
      
      // Simulate AI analysis
      setTimeout(() => {
        alert("Scan complete! Tomato - Early Blight detected. Check diagnosis section for details.");
      }, 2000);
    }
  };

  // Stop camera
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    setShowCamera(false);
  };

  // Close camera
  const closeCamera = () => {
    stopCamera();
    setShowCamera(false);
    setScanning(false);
    setCapturedImage(null);
  };

  // Retake photo
  const retakePhoto = () => {
    setCapturedImage(null);
    startCamera();
  };

  return (
    <div className="home-dashboard-container">
      {/* ===== Modern Sidebar ===== */}
      <aside className={`home-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <div className="logo-container">
            <div className="logo-icon">🌾</div>
            {!sidebarCollapsed && (
              <h2 className="home-sidebar-logo">KisanSathi</h2>
            )}
          </div>
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>
        
        <nav className="sidebar-nav">
          <ul className="home-menu">
            <li 
              className="menu-item active" 
              onClick={() => navigate("/Home")}
              title="Home"
            >
              <span className="menu-icon">🏠</span>
              {!sidebarCollapsed && <span className="menu-text">Home</span>}
            </li>
            <li 
              className="menu-item" 
              onClick={() => navigate("/Profile")}
              title="Profile"
            >
              <span className="menu-icon">👤</span>
              {!sidebarCollapsed && <span className="menu-text">Profile</span>}
            </li>
            <li 
              className="menu-item" 
              onClick={() => navigate("/Cropdisease")}
              title="Crop Disease"
            >
              <span className="menu-icon">🌿</span>
              {!sidebarCollapsed && <span className="menu-text">Crop Disease</span>}
              {!sidebarCollapsed && <span className="notification-badge">3</span>}
            </li>
            <li 
              className="menu-item" 
              onClick={() => navigate("/Analytics")}
              title="Analytics"
            >
              <span className="menu-icon">📊</span>
              {!sidebarCollapsed && <span className="menu-text">Analytics</span>}
            </li>
            <li 
              className="menu-item" 
              onClick={() => navigate("/Market")}
              title="Market Prices"
            >
              <span className="menu-icon">💰</span>
              {!sidebarCollapsed && <span className="menu-text">Market Prices</span>}
            </li>
            <li 
              className="menu-item" 
              onClick={() => navigate("/Weather")}
              title="Weather"
            >
              <span className="menu-icon">🌤️</span>
              {!sidebarCollapsed && <span className="menu-text">Weather</span>}
            </li>
            <li 
              className="menu-item" 
              onClick={() => navigate("/Expert")}
              title="Expert Help"
            >
              <span className="menu-icon">💬</span>
              {!sidebarCollapsed && <span className="menu-text">Expert Help</span>}
            </li>
          </ul>

          {/* Secondary Menu */}
          <div className="sidebar-divider"></div>
          
          <ul className="home-menu secondary-menu">
            <li 
              className="menu-item" 
              onClick={() => navigate("/Notification")}
              title="Notifications"
            >
              <span className="menu-icon">🔔</span>
              {!sidebarCollapsed && <span className="menu-text">Notifications</span>}
              {!sidebarCollapsed && <span className="notification-badge">5</span>}
            </li>
            <li 
              className="menu-item" 
              onClick={() => navigate("/Help")}
              title="Help & Support"
            >
              <span className="menu-icon">❓</span>
              {!sidebarCollapsed && <span className="menu-text">Help & Support</span>}
            </li>
            <li 
              className="menu-item" 
              onClick={() => navigate("/Settings")}
              title="Settings"
            >
              <span className="menu-icon">⚙️</span>
              {!sidebarCollapsed && <span className="menu-text">Settings</span>}
            </li>
            <li 
              className="menu-item logout" 
              onClick={() => navigate("/Logout")}
              title="Logout"
            >
              <span className="menu-icon">🚪</span>
              {!sidebarCollapsed && <span className="menu-text">Logout</span>}
            </li>
          </ul>
        </nav>
        
        {/* User Profile Section */}
        {!sidebarCollapsed && (
          <div className="sidebar-footer">
            <div className="user-profile-mini">
              <div className="mini-avatar">
                {userName.charAt(0).toUpperCase()}
              </div>
              <div className="mini-user-info">
                <span className="mini-name">{userName}</span>
                <span className="mini-status">Premium Farmer</span>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* ===== Main Content ===== */}
      <div className={`home-main-content ${sidebarCollapsed ? 'expanded' : ''}`}>
        {/* ===== Enhanced Top Navbar ===== */}
        <header className="home-top-navbar">
          <div className="navbar-left">
            <div className="breadcrumb">
              <span>Home</span>
              <span className="breadcrumb-divider">/</span>
              <span className="breadcrumb-active">Dashboard</span>
            </div>
            <h1 className="welcome-title">Welcome back, {userName}! 👋</h1>
          </div>
          
          <div className="navbar-right">
            <div className="search-bar">
              <input type="text" placeholder="Search crops, diseases, tips..." />
              <span className="search-icon">🔍</span>
            </div>
            
            <div className="nav-actions">
              <button className="nav-btn" title="Notifications">
                <span className="btn-icon">🔔</span>
                <span className="nav-badge">5</span>
              </button>
              <button className="nav-btn" title="Messages">
                <span className="btn-icon">💬</span>
                <span className="nav-badge">2</span>
              </button>
              <button className="nav-btn" title="Settings">
                <span className="btn-icon">⚙️</span>
              </button>
              
              <div className="user-profile" onClick={() => navigate("/Profile")}>
                <div className="profile-avatar">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <div className="profile-info">
                  <span className="profile-name">{userName}</span>
                  <span className="profile-role">Farmer</span>
                </div>
                <span className="profile-arrow">▼</span>
              </div>
            </div>
          </div>
        </header>

        {/* ===== Dashboard Body ===== */}
        <div className="home-dashboard-body">
          {/* Stats Overview Cards */}
          <div className="stats-overview">
            <div className="stat-card primary">
              <div className="stat-content">
                <div className="stat-icon">🌿</div>
                <div className="stat-info">
                  <div className="stat-value">85%</div>
                  <div className="stat-label">Crop Health</div>
                </div>
              </div>
              <div className="stat-trend positive">+5% ↗</div>
            </div>
            
            <div className="stat-card warning">
              <div className="stat-content">
                <div className="stat-icon">⚠️</div>
                <div className="stat-info">
                  <div className="stat-value">2</div>
                  <div className="stat-label">Active Alerts</div>
                </div>
              </div>
              <div className="stat-trend negative">-1% ↘</div>
            </div>
            
            <div className="stat-card info">
              <div className="stat-content">
                <div className="stat-icon">📸</div>
                <div className="stat-info">
                  <div className="stat-value">12</div>
                  <div className="stat-label">Total Scans</div>
                </div>
              </div>
              <div className="stat-trend positive">+3 ↗</div>
            </div>
            
            <div className="stat-card success">
              <div className="stat-content">
                <div className="stat-icon">💰</div>
                <div className="stat-info">
                  <div className="stat-value">₹24.5K</div>
                  <div className="stat-label">Monthly Revenue</div>
                </div>
              </div>
              <div className="stat-trend positive">+12% ↗</div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="main-grid">
            {/* Left Column - Primary Actions */}
            <div className="left-column">
              {/* Weather Card */}
              <div className="content-card weather-card">
                <div className="card-header">
                  <h3>🌤️ Weather Today</h3>
                  <span className="weather-location">📍 Your Farm</span>
                </div>
                <div className="weather-content">
                  <div className="weather-main">
                    <div className="temperature">32°C</div>
                    <div className="weather-condition">Mostly Sunny</div>
                  </div>
                  <div className="weather-details">
                    <div className="weather-item">
                      <span className="weather-label">Humidity</span>
                      <span className="weather-value">65%</span>
                    </div>
                    <div className="weather-item">
                      <span className="weather-label">Rain Chance</span>
                      <span className="weather-value">10%</span>
                    </div>
                    <div className="weather-item">
                      <span className="weather-label">Wind Speed</span>
                      <span className="weather-value">12 km/h</span>
                    </div>
                  </div>
                </div>
                <div className="weather-forecast">
                  <div className="forecast-item">
                    <span>Tomorrow</span>
                    <span>31°C</span>
                    <span>☀️</span>
                  </div>
                  <div className="forecast-item">
                    <span>Wed</span>
                    <span>30°C</span>
                    <span>⛅</span>
                  </div>
                  <div className="forecast-item">
                    <span>Thu</span>
                    <span>29°C</span>
                    <span>🌧️</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="content-card quick-actions-card">
                <div className="card-header">
                  <h3>🚀 Quick Actions</h3>
                </div>
                <div className="action-grid">
                  <button className="action-btn primary">
                    <span className="action-icon">📸</span>
                    <span className="action-text">Scan Crop</span>
                  </button>
                  <button className="action-btn secondary">
                    <span className="action-icon">📊</span>
                    <span className="action-text">Analytics</span>
                  </button>
                  <button className="action-btn tertiary">
                    <span className="action-icon">💬</span>
                    <span className="action-text">Expert Chat</span>
                  </button>
                  <button className="action-btn quaternary">
                    <span className="action-icon">🛒</span>
                    <span className="action-text">Market Prices</span>
                  </button>
                </div>
              </div>

              {/* Recent Diagnoses */}
              <div className="content-card diagnoses-card">
                <div className="card-header">
                  <h3>🧠 Recent Diagnoses</h3>
                  <button className="view-all-btn">View All</button>
                </div>
                <div className="diagnoses-list">
                  <div className="diagnosis-item critical">
                    <div className="diagnosis-icon">🍅</div>
                    <div className="diagnosis-content">
                      <div className="diagnosis-title">Tomato - Early Blight</div>
                      <div className="diagnosis-subtitle">Moderate severity • 2 days ago</div>
                    </div>
                    <div className="diagnosis-status">Action Needed</div>
                  </div>
                  <div className="diagnosis-item healthy">
                    <div className="diagnosis-icon">🌾</div>
                    <div className="diagnosis-content">
                      <div className="diagnosis-title">Rice Plant</div>
                      <div className="diagnosis-subtitle">Healthy • 1 week ago</div>
                    </div>
                    <div className="diagnosis-status">Good</div>
                  </div>
                  <div className="diagnosis-item warning">
                    <div className="diagnosis-icon">🌽</div>
                    <div className="diagnosis-content">
                      <div className="diagnosis-title">Corn - Nutrient Deficit</div>
                      <div className="diagnosis-subtitle">Mild • 3 days ago</div>
                    </div>
                    <div className="diagnosis-status">Monitor</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Secondary Content */}
            <div className="right-column">
              {/* CropCare AI Scanner */}
              <div className="content-card scanner-card">
                <div className="scanner-header">
                  <h2>🌾 CropCare AI</h2>
                  <p>Smart crop disease detection powered by AI</p>
                </div>
                <div className="scanner-content">
                  <div className="scanner-visual">
                    <div className="scanner-icon">📷</div>
                    <div className="scanner-glow"></div>
                  </div>
                  <div className="scanner-info">
                    <h3>Instant Crop Analysis</h3>
                    <p>Scan your crops and get AI-powered diagnosis in seconds</p>
                    <button 
                      className="scan-primary-btn"
                      onClick={startCamera}
                      disabled={scanning}
                    >
                      <span className="btn-icon">📸</span>
                      {scanning ? "Starting Camera..." : "Start Scanning"}
                    </button>
                  </div>
                </div>
                <div className="scanner-stats">
                  <div className="stat">
                    <div className="stat-number">98%</div>
                    <div className="stat-label">Accuracy</div>
                  </div>
                  <div className="stat">
                    <div className="stat-number">2s</div>
                    <div className="stat-label">Scan Time</div>
                  </div>
                  <div className="stat">
                    <div className="stat-number">50+</div>
                    <div className="stat-label">Crop Types</div>
                  </div>
                </div>
              </div>

              {/* Farming Tips */}
              <div className="content-card tips-card">
                <div className="card-header">
                  <h3>💡 Farming Tips</h3>
                  <button className="view-all-btn">More Tips</button>
                </div>
                <div className="tips-list">
                  <div className="tip-item">
                    <div className="tip-icon">🔄</div>
                    <div className="tip-content">
                      <h4>Crop Rotation Benefits</h4>
                      <p>Improve soil health and reduce pest infestations</p>
                    </div>
                  </div>
                  <div className="tip-item">
                    <div className="tip-icon">💧</div>
                    <div className="tip-content">
                      <h4>Smart Irrigation</h4>
                      <p>Water early morning to reduce evaporation</p>
                    </div>
                  </div>
                  <div className="tip-item">
                    <div className="tip-icon">🌿</div>
                    <div className="tip-content">
                      <h4>Natural Pest Control</h4>
                      <p>Use neem oil spray for organic protection</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Local Alerts */}
              <div className="content-card alerts-card">
                <div className="card-header">
                  <h3>🚨 Local Alerts</h3>
                  <span className="alert-badge">New</span>
                </div>
                <div className="alert-content">
                  <div className="alert-icon">⚠️</div>
                  <div className="alert-details">
                    <h4>Leaf Curl Outbreak</h4>
                    <p>Reported in nearby districts. Take preventive measures immediately.</p>
                    <div className="alert-meta">
                      <span>📍 15km from you</span>
                      <span>🕒 2 hours ago</span>
                    </div>
                  </div>
                </div>
                <button className="alert-action-btn">View Details & Solutions</button>
              </div>
            </div>
          </div>

          {/* Bottom Features Grid */}
          <div className="features-section">
            <h2>✨ Smart Farming Features</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🌦️</div>
                <h3>Weather Intelligence</h3>
                <p>Real-time forecasts and smart alerts for your farming schedule</p>
                <button className="feature-btn">Explore</button>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📈</div>
                <h3>Crop Analytics</h3>
                <p>AI-powered insights and growth predictions for better yield</p>
                <button className="feature-btn">Explore</button>
              </div>
              <div className="feature-card">
                <div className="feature-icon">💰</div>
                <h3>Market Connect</h3>
                <p>Live market prices and direct buyer connections</p>
                <button className="feature-btn">Explore</button>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🤖</div>
                <h3>AI Assistant</h3>
                <p>24/7 farming guidance and expert recommendations</p>
                <button className="feature-btn">Explore</button>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Footer ===== */}
        <footer className="home-footer">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <span className="logo">🌾</span>
                <span>KisanSathi</span>
              </div>
              <p>Empowering farmers with AI-driven agriculture solutions</p>
            </div>
            <div className="footer-section">
              <div className="footer-links">
                <a href="#privacy">Privacy Policy</a>
                <a href="#terms">Terms of Service</a>
                <a href="#contact">Contact Support</a>
              </div>
            </div>
            <div className="footer-section">
              <div className="social-links">
                <span>📘</span>
                <span>🐦</span>
                <span>📷</span>
              </div>
              <p className="copyright">© 2025 KisanSathi. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>

      {/* Camera Modal - Same as before */}
      {showCamera && (
        <div className="camera-modal-overlay">
          <div className="camera-modal">
            <div className="camera-header">
              <h3>📸 Crop Scanner</h3>
              <button className="close-camera-btn" onClick={closeCamera}>
                ✕
              </button>
            </div>
            
            <div className="camera-body">
              {!capturedImage ? (
                <>
                  <div className="camera-frame">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="camera-video"
                    />
                    <div className="scan-guide">
                      <div className="guide-frame"></div>
                      <p>Position the crop leaf within the frame</p>
                    </div>
                  </div>
                  
                  <div className="camera-controls">
                    <button className="camera-btn capture-btn" onClick={captureImage}>
                      📷 Capture
                    </button>
                    <button className="camera-btn cancel-btn" onClick={closeCamera}>
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <div className="preview-section">
                  <div className="image-preview">
                    <img src={capturedImage} alt="Captured crop" />
                    <div className="scanning-overlay">
                      <div className="scanning-animation">
                        <div className="scan-line"></div>
                        <p>Analyzing crop health...</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="preview-controls">
                    <button className="preview-btn retake-btn" onClick={retakePhoto}>
                      🔄 Retake
                    </button>
                    <button className="preview-btn confirm-btn" onClick={closeCamera}>
                      ✅ Use This Photo
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            <canvas ref={canvasRef} style={{ display: 'none' }} />
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeDashboard;