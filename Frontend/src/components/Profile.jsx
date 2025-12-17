// Profile.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

const Profile = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("personal");
  const [isEditing, setIsEditing] = useState(false);

  // Sample user data - in real app, this would come from context/API
  const [userData, setUserData] = useState({
    personalInfo: {
      name: "Ansuman Ojha",
      email: "ansu.kumar@example.com",
      phone: "+91 98765 43210",
      location: "Odisha, India",
      joinDate: "January 15, 2020",
      farmerId: "FARM2024001"
    },
    farmDetails: {
      farmName: "Green Valley Farms",
      totalArea: "12.5 acres",
      soilType: "Loamy Soil",
      irrigation: "Drip Irrigation",
      mainCrops: ["Wheat", "Rice", "Cotton"],
      experience: "8 years"
    },
    subscription: {
      plan: "Premium",
      status: "Active",
      renewal: "March 15, 2025",
      features: ["Unlimited Scans", "Priority Support", "Advanced Analytics"]
    }
  });

  const [editForm, setEditForm] = useState(userData.personalInfo);

  const handleInputChange = (field, value) => {
    setEditForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    setUserData(prev => ({
      ...prev,
      personalInfo: editForm
    }));
    setIsEditing(false);
  };

  const stats = [
    { label: "Crops Scanned", value: "47", icon: "🌾", color: "#4caf50" },
    { label: "Diseases Detected", value: "12", icon: "🔍", color: "#ff9800" },
    { label: "Expert Chats", value: "8", icon: "💬", color: "#2196f3" },
    { label: "Success Rate", value: "89%", icon: "📈", color: "#9c27b0" }
  ];

  const recentActivities = [
    { action: "Crop Scan", details: "Tomato - Early Blight", time: "2 hours ago", icon: "📸" },
    { action: "Chat", details: "Consulted with Dr. Sharma", time: "1 day ago", icon: "💬" },
    { action: "Report", details: "Monthly Farm Analysis", time: "3 days ago", icon: "📊" },
    { action: "Weather", details: "Checked forecast", time: "1 week ago", icon: "🌤️" }
  ];

  return (
    <div className="profile-container">
      {/* Sidebar */}
      <aside className="profile-sidebar">
        <div className="sidebar-header">
          <div className="logo-container" onClick={() => navigate("/")}>
            <div className="logo-icon">🌾</div>
            <h2 className="sidebar-logo">KisanSathi</h2>
          </div>
        </div>
        
        <nav className="profile-nav">
          <div 
            className={`nav-item ${activeTab === "personal" ? "active" : ""}`}
            onClick={() => setActiveTab("personal")}
          >
            <span className="nav-icon">👤</span>
            <span className="nav-text">Personal Info</span>
          </div>
          <div 
            className={`nav-item ${activeTab === "farm" ? "active" : ""}`}
            onClick={() => setActiveTab("farm")}
          >
            <span className="nav-icon">🚜</span>
            <span className="nav-text">Farm Details</span>
          </div>
          <div 
            className={`nav-item ${activeTab === "subscription" ? "active" : ""}`}
            onClick={() => setActiveTab("subscription")}
          >
            <span className="nav-icon">💎</span>
            <span className="nav-text">Subscription</span>
          </div>
          <div 
            className={`nav-item ${activeTab === "settings" ? "active" : ""}`}
            onClick={() => setActiveTab("settings")}
          >
            <span className="nav-icon">⚙️</span>
            <span className="nav-text">Settings</span>
          </div>
          <div 
            className={`nav-item ${activeTab === "privacy" ? "active" : ""}`}
            onClick={() => setActiveTab("privacy")}
          >
            <span className="nav-icon">🔒</span>
            <span className="nav-text">Privacy & Security</span>
          </div>
        </nav>

        <div className="sidebar-footer">
          <button 
            className="back-to-dashboard-btn"
            onClick={() => navigate("/Home")}
          >
            <span>⬅️</span>
            Back Home
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="profile-main-content">
        {/* Header */}
        <header className="profile-header">
          <div className="header-content">
            <h1>My Profile</h1>
            <p>Manage your account settings and preferences</p>
          </div>
          <div className="header-actions">
            <button className="notification-btn">
              <span>🔔</span>
              <div className="notification-dot"></div>
            </button>
            <button 
              className="help-btn"
              onClick={() => navigate("/Help")}
            >
              <span>❓</span>
              Help
            </button>
          </div>
        </header>

        {/* Profile Overview */}
        <section className="profile-overview">
          <div className="profile-card">
            <div className="profile-avatar-section">
              <div className="avatar-container">
                <div className="user-avatar">👨‍🌾</div>
                <div className="online-status"></div>
              </div>
              <div className="profile-basic-info">
                <h2>{userData.personalInfo.name}</h2>
                <p>Premium Farmer Member</p>
                <div className="member-since">
                  Member since {userData.personalInfo.joinDate}
                </div>
              </div>
            </div>
            
            <div className="profile-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div 
                    className="stat-icon"
                    style={{ backgroundColor: `${stat.color}20` }}
                  >
                    {stat.icon}
                  </div>
                  <div className="stat-info">
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content Area */}
        <div className="profile-content-area">
          {/* Left Column */}
          <div className="content-left">
            {/* Personal Information Tab */}
            {activeTab === "personal" && (
              <div className="tab-content">
                <div className="section-header">
                  <h2>Personal Information</h2>
                  <button 
                    className={`edit-btn ${isEditing ? 'editing' : ''}`}
                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                  >
                    {isEditing ? '💾 Save Changes' : '✏️ Edit Profile'}
                  </button>
                </div>

                <div className="info-card">
                  {isEditing ? (
                    <div className="edit-form">
                      <div className="form-group">
                        <label>Full Name</label>
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div className="form-group">
                        <label>Email Address</label>
                        <input
                          type="email"
                          value={editForm.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div className="form-group">
                        <label>Phone Number</label>
                        <input
                          type="tel"
                          value={editForm.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div className="form-group">
                        <label>Location</label>
                        <input
                          type="text"
                          value={editForm.location}
                          onChange={(e) => handleInputChange('location', e.target.value)}
                          className="form-input"
                        />
                      </div>
                      <div className="form-actions">
                        <button 
                          className="cancel-btn"
                          onClick={() => {
                            setIsEditing(false);
                            setEditForm(userData.personalInfo);
                          }}
                        >
                          Cancel
                        </button>
                        <button 
                          className="save-btn"
                          onClick={handleSave}
                        >
                          Save Changes
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="info-grid">
                      <div className="info-item">
                        <label>Full Name</label>
                        <span>{userData.personalInfo.name}</span>
                      </div>
                      <div className="info-item">
                        <label>Email Address</label>
                        <span>{userData.personalInfo.email}</span>
                      </div>
                      <div className="info-item">
                        <label>Phone Number</label>
                        <span>{userData.personalInfo.phone}</span>
                      </div>
                      <div className="info-item">
                        <label>Location</label>
                        <span>{userData.personalInfo.location}</span>
                      </div>
                      <div className="info-item">
                        <label>Farmer ID</label>
                        <span className="farmer-id">{userData.personalInfo.farmerId}</span>
                      </div>
                      <div className="info-item">
                        <label>Member Since</label>
                        <span>{userData.personalInfo.joinDate}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Farm Details Tab */}
            {activeTab === "farm" && (
              <div className="tab-content">
                <div className="section-header">
                  <h2>Farm Details</h2>
                  <button className="edit-btn">✏️ Edit Farm Info</button>
                </div>

                <div className="info-card">
                  <div className="info-grid">
                    <div className="info-item">
                      <label>Farm Name</label>
                      <span>{userData.farmDetails.farmName}</span>
                    </div>
                    <div className="info-item">
                      <label>Total Area</label>
                      <span>{userData.farmDetails.totalArea}</span>
                    </div>
                    <div className="info-item">
                      <label>Soil Type</label>
                      <span>{userData.farmDetails.soilType}</span>
                    </div>
                    <div className="info-item">
                      <label>Irrigation System</label>
                      <span>{userData.farmDetails.irrigation}</span>
                    </div>
                    <div className="info-item">
                      <label>Farming Experience</label>
                      <span>{userData.farmDetails.experience}</span>
                    </div>
                    <div className="info-item full-width">
                      <label>Main Crops</label>
                      <div className="crops-tags">
                        {userData.farmDetails.mainCrops.map((crop, index) => (
                          <span key={index} className="crop-tag">
                            {crop}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="farm-map-section">
                  <h3>Farm Location</h3>
                  <div className="map-placeholder">
                    <div className="map-icon">🗺️</div>
                    <p>Farm Map View</p>
                    <button className="view-map-btn">View Detailed Map</button>
                  </div>
                </div>
              </div>
            )}

            {/* Subscription Tab */}
            {activeTab === "subscription" && (
              <div className="tab-content">
                <div className="section-header">
                  <h2>Subscription Plan</h2>
                  <button className="upgrade-btn">💎 Upgrade Plan</button>
                </div>

                <div className="subscription-card premium">
                  <div className="subscription-header">
                    <div className="plan-info">
                      <h3>{userData.subscription.plan} Plan</h3>
                      <span className="status-badge active">Active</span>
                    </div>
                    <div className="plan-price">
                      <span className="price">₹999</span>
                      <span className="period">/month</span>
                    </div>
                  </div>

                  <div className="subscription-features">
                    <h4>Included Features:</h4>
                    <ul>
                      {userData.subscription.features.map((feature, index) => (
                        <li key={index}>✓ {feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="subscription-footer">
                    <div className="renewal-info">
                      <span>Renews on {userData.subscription.renewal}</span>
                    </div>
                    <div className="subscription-actions">
                      <button className="manage-btn">Manage Subscription</button>
                      <button className="cancel-plan-btn">Cancel Plan</button>
                    </div>
                  </div>
                </div>

                <div className="billing-history">
                  <h3>Billing History</h3>
                  <div className="billing-table">
                    <div className="billing-row header">
                      <span>Date</span>
                      <span>Description</span>
                      <span>Amount</span>
                      <span>Status</span>
                    </div>
                    <div className="billing-row">
                      <span>Feb 15, 2024</span>
                      <span>Premium Plan</span>
                      <span>₹999</span>
                      <span className="status paid">Paid</span>
                    </div>
                    <div className="billing-row">
                      <span>Jan 15, 2024</span>
                      <span>Premium Plan</span>
                      <span>₹999</span>
                      <span className="status paid">Paid</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="tab-content">
                <div className="section-header">
                  <h2>Account Settings</h2>
                </div>

                <div className="settings-card">
                  <h3>Notifications</h3>
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Push Notifications</h4>
                      <p>Receive alerts for crop diseases and weather updates</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Email Notifications</h4>
                      <p>Get weekly reports and market updates via email</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>SMS Alerts</h4>
                      <p>Critical alerts via SMS</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="settings-card">
                  <h3>Preferences</h3>
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Language</h4>
                      <p>Choose your preferred language</p>
                    </div>
                    <select className="language-select">
                      <option>English</option>
                      <option>Hindi</option>
                      <option>Punjabi</option>
                      <option>Telugu</option>
                    </select>
                  </div>
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Temperature Unit</h4>
                      <p>Choose your preferred temperature unit</p>
                    </div>
                    <div className="unit-toggle">
                      <button className="unit-active">°C</button>
                      <button>°F</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Privacy & Security Tab */}
            {activeTab === "privacy" && (
              <div className="tab-content">
                <div className="section-header">
                  <h2>Privacy & Security</h2>
                </div>

                <div className="security-card">
                  <h3>Security Settings</h3>
                  <div className="security-item">
                    <div className="security-info">
                      <h4>Change Password</h4>
                      <p>Last changed 3 months ago</p>
                    </div>
                    <button className="change-password-btn">Change</button>
                  </div>
                  <div className="security-item">
                    <div className="security-info">
                      <h4>Two-Factor Authentication</h4>
                      <p>Add an extra layer of security to your account</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="privacy-card">
                  <h3>Data Privacy</h3>
                  <div className="privacy-item">
                    <div className="privacy-info">
                      <h4>Data Sharing</h4>
                      <p>Allow anonymous data sharing to improve our services</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                  <div className="privacy-item">
                    <div className="privacy-info">
                      <h4>Location Access</h4>
                      <p>Allow access to your location for accurate weather data</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>

                <div className="danger-zone">
                  <h3>Danger Zone</h3>
                  <div className="danger-actions">
                    <button className="export-data-btn">📥 Export My Data</button>
                    <button className="delete-account-btn">🗑️ Delete Account</button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Recent Activity */}
          <div className="content-right">
            <div className="activity-card">
              <h3>Recent Activity</h3>
              <div className="activity-list">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="activity-item">
                    <div className="activity-icon">{activity.icon}</div>
                    <div className="activity-details">
                      <div className="activity-action">{activity.action}</div>
                      <div className="activity-info">{activity.details}</div>
                      <div className="activity-time">{activity.time}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="view-all-btn">View All Activity</button>
            </div>

            <div className="quick-actions-card">
              <h3>Quick Actions</h3>
              <div className="quick-actions">
                <button className="quick-action-btn" onClick={() => navigate("/Dashboard")}>
                  <span>📸</span>
                  Scan Crop
                </button>
                <button className="quick-action-btn">
                  <span>💬</span>
                  Chat Expert
                </button>
                <button className="quick-action-btn">
                  <span>📊</span>
                  View Reports
                </button>
                <button className="quick-action-btn">
                  <span>🌤️</span>
                  Check Weather
                </button>
              </div>
            </div>

            <div className="achievements-card">
              <h3>Achievements</h3>
              <div className="achievements-list">
                <div className="achievement unlocked">
                  <span>🏆</span>
                  <div>
                    <h4>First Scan</h4>
                    <p>Completed your first crop scan</p>
                  </div>
                </div>
                <div className="achievement unlocked">
                  <span>🔍</span>
                  <div>
                    <h4>Disease Detective</h4>
                    <p>Detected 10+ diseases</p>
                  </div>
                </div>
                <div className="achievement locked">
                  <span>💬</span>
                  <div>
                    <h4>Expert Communicator</h4>
                    <p>Chat with 5 different experts</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;