// Logout.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Logout.css";

const Logout = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          handleLogout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    setIsLoggingOut(true);
    
    // Clear user data from localStorage
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userToken");
    localStorage.removeItem("farmData");
    
    // Simulate API call to logout
    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  const handleCancelLogout = () => {
    navigate("/Dashboard");
  };

  const handleStayLoggedIn = () => {
    navigate("/Dashboard");
  };

  return (
    <div className="logout-container">
      <div className="logout-content">
        {/* Header */}
        <div className="logout-header">
          <div className="logo-section">
            <div className="logo-icon">🌾</div>
            <h1 className="logo-text">KisanSathi</h1>
          </div>
        </div>

        {/* Main Logout Card */}
        <div className="logout-card">
          <div className="logout-icon">
            {isLoggingOut ? "👋" : "⚠️"}
          </div>
          
          <h2 className="logout-title">
            {isLoggingOut ? "Logging Out..." : "Are you sure you want to logout?"}
          </h2>
          
          <p className="logout-message">
            {isLoggingOut 
              ? "Thank you for using KisanSathi. Redirecting to home page..."
              : `You will be automatically logged out in ${countdown} seconds. Make sure to save any unsaved work.`
            }
          </p>

          {!isLoggingOut && (
            <div className="logout-warning">
              <div className="warning-item">
                <span className="warning-icon">📊</span>
                <span>Unsaved reports will be lost</span>
              </div>
              <div className="warning-item">
                <span className="warning-icon">💬</span>
                <span>Active expert chats will end</span>
              </div>
              <div className="warning-item">
                <span className="warning-icon">🌾</span>
                <span>Scan progress will be reset</span>
              </div>
            </div>
          )}

          {/* Progress Bar */}
          <div className="logout-progress">
            <div 
              className="progress-bar"
              style={{ 
                width: isLoggingOut ? '100%' : `${((5 - countdown) / 5) * 100}%` 
              }}
            ></div>
          </div>

          {/* Action Buttons */}
          <div className="logout-actions">
            {!isLoggingOut ? (
              <>
                <button 
                  className="logout-btn cancel-btn"
                  onClick={handleCancelLogout}
                >
                  <span className="btn-icon">←</span>
                  Stay Logged In
                </button>
                <button 
                  className="logout-btn confirm-btn"
                  onClick={handleLogout}
                >
                  <span className="btn-icon">🚪</span>
                  Logout Now
                </button>
              </>
            ) : (
              <div className="logout-success">
                <div className="success-animation">
                  <div className="checkmark">✓</div>
                </div>
                <p className="success-message">Successfully logged out!</p>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          {!isLoggingOut && (
            <div className="session-stats">
              <h4>Your Session Summary</h4>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-icon">📸</span>
                  <div className="stat-info">
                    <div className="stat-value">3</div>
                    <div className="stat-label">Crops Scanned</div>
                  </div>
                </div>
                <div className="stat-item">
                  <span className="stat-icon">💬</span>
                  <div className="stat-info">
                    <div className="stat-value">2</div>
                    <div className="stat-label">Expert Chats</div>
                  </div>
                </div>
                <div className="stat-item">
                  <span className="stat-icon">⏱️</span>
                  <div className="stat-info">
                    <div className="stat-value">45m</div>
                    <div className="stat-label">Session Time</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="logout-footer">
          <p>Having issues? <span className="help-link" onClick={() => navigate("/Help")}>Get Help</span></p>
          <div className="footer-links">
            <span onClick={() => navigate("/Privacy")}>Privacy Policy</span>
            <span onClick={() => navigate("/Terms")}>Terms of Service</span>
            <span onClick={() => navigate("/Contact")}>Contact Support</span>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="background-elements">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-circle circle-3"></div>
        <div className="bg-leaf leaf-1">🍃</div>
        <div className="bg-leaf leaf-2">🌱</div>
        <div className="bg-leaf leaf-3">🌾</div>
      </div>
    </div>
  );
};

export default Logout;