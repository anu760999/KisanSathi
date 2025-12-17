import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Notification.css";

const Notifications = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "Farmer";
  
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "alert",
      title: "Weather Alert",
      message: "Heavy rainfall expected in your area tomorrow. Take necessary precautions for your crops.",
      time: "10 minutes ago",
      read: false,
      icon: "🌧️"
    },
    {
      id: 2,
      type: "disease",
      title: "Crop Disease Detected",
      message: "Early blight detected in tomato crops. Suggested treatment available.",
      time: "2 hours ago",
      read: false,
      icon: "🦠"
    },
    {
      id: 3,
      type: "market",
      title: "Price Update",
      message: "Tomato prices have increased by 15% in local markets.",
      time: "5 hours ago",
      read: true,
      icon: "💰"
    },
    {
      id: 4,
      type: "tip",
      title: "Farming Tip",
      message: "Optimal time for fertilizer application in current weather conditions.",
      time: "1 day ago",
      read: true,
      icon: "💡"
    },
    {
      id: 5,
      type: "system",
      title: "System Update",
      message: "New features added to CropCare AI. Check out the improved scanning.",
      time: "2 days ago",
      read: true,
      icon: "🔄"
    },
    {
      id: 6,
      type: "alert",
      title: "Pest Warning",
      message: "Increased pest activity reported in nearby farms. Monitor your crops closely.",
      time: "3 days ago",
      read: true,
      icon: "🐛"
    }
  ]);

  const [filter, setFilter] = useState("all");
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const markAsRead = (id) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(notification => notification.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const filteredNotifications = notifications.filter(notification => {
    if (showUnreadOnly && notification.read) return false;
    if (filter !== "all" && notification.type !== filter) return false;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type) => {
    const icons = {
      alert: "⚠️",
      disease: "🦠",
      market: "💰",
      tip: "💡",
      system: "🔄"
    };
    return icons[type] || "🔔";
  };

  const getTypeColor = (type) => {
    const colors = {
      alert: "#ff6b6b",
      disease: "#ffa726",
      market: "#4caf50",
      tip: "#29b6f6",
      system: "#ba68c8"
    };
    return colors[type] || "#666";
  };

  return (
    <div className="notifications-container">
      {/* Sidebar */}
      <aside className="notifications-sidebar">
        <div className="sidebar-header">
          <div className="logo-container" onClick={() => navigate("/")}>
            <div className="logo-icon">🌾</div>
            <h2 className="sidebar-logo">KisanSathi</h2>
          </div>
        </div>
        
        <ul className="sidebar-menu">
          <li className="menu-item" onClick={() => navigate("/")}>
            <span className="menu-icon">←</span>
            <span>Back to Home</span>
          </li>
          <li className="menu-item active">
            <span className="menu-icon">🔔</span>
            <span>Notifications</span>
            {unreadCount > 0 && <span className="notification-count">{unreadCount}</span>}
          </li>
          <li className="menu-item" onClick={() => navigate("/Profile")}>
            <span className="menu-icon">👤</span>
            <span>Profile</span>
          </li>
          <li className="menu-item" onClick={() => navigate("/Help")}>
            <span className="menu-icon">❓</span>
            <span>Help</span>
          </li>
        </ul>
        
        <div className="sidebar-footer">
          <div className="user-profile-mini">
            <div className="mini-avatar">👨‍🌾</div>
            <div className="mini-user-info">
              <span className="mini-name">{userName}</span>
              <span className="mini-status">Online</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="notifications-main-content">
        {/* Header */}
        <header className="notifications-header">
          <div className="header-left">
            <h1>Notifications</h1>
            <p>Stay updated with your farming activities</p>
          </div>
          <div className="header-actions">
            <button 
              className={`filter-toggle ${showUnreadOnly ? 'active' : ''}`}
              onClick={() => setShowUnreadOnly(!showUnreadOnly)}
            >
              <span className="toggle-icon">👁️</span>
              Show Unread Only
            </button>
            <button className="mark-all-read" onClick={markAllAsRead}>
              <span className="action-icon">✓</span>
              Mark All Read
            </button>
          </div>
        </header>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          <button 
            className={`tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Notifications
          </button>
          <button 
            className={`tab ${filter === 'alert' ? 'active' : ''}`}
            onClick={() => setFilter('alert')}
          >
            ⚠️ Alerts
          </button>
          <button 
            className={`tab ${filter === 'disease' ? 'active' : ''}`}
            onClick={() => setFilter('disease')}
          >
            🦠 Diseases
          </button>
          <button 
            className={`tab ${filter === 'market' ? 'active' : ''}`}
            onClick={() => setFilter('market')}
          >
            💰 Market
          </button>
          <button 
            className={`tab ${filter === 'tip' ? 'active' : ''}`}
            onClick={() => setFilter('tip')}
          >
            💡 Tips
          </button>
        </div>

        {/* Notifications List */}
        <div className="notifications-list">
          {filteredNotifications.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔔</div>
              <h3>No notifications</h3>
              <p>You're all caught up! New notifications will appear here.</p>
            </div>
          ) : (
            filteredNotifications.map(notification => (
              <div 
                key={notification.id} 
                className={`notification-card ${notification.read ? 'read' : 'unread'}`}
              >
                <div className="notification-icon" style={{ backgroundColor: `${getTypeColor(notification.type)}20` }}>
                  <span style={{ color: getTypeColor(notification.type) }}>
                    {notification.icon}
                  </span>
                </div>
                
                <div className="notification-content">
                  <div className="notification-header">
                    <h4 className="notification-title">{notification.title}</h4>
                    <span className="notification-time">{notification.time}</span>
                  </div>
                  <p className="notification-message">{notification.message}</p>
                  <div className="notification-type" style={{ color: getTypeColor(notification.type) }}>
                    {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
                  </div>
                </div>
                
                <div className="notification-actions">
                  {!notification.read && (
                    <button 
                      className="action-btn read-btn"
                      onClick={() => markAsRead(notification.id)}
                      title="Mark as read"
                    >
                      ✓
                    </button>
                  )}
                  <button 
                    className="action-btn delete-btn"
                    onClick={() => deleteNotification(notification.id)}
                    title="Delete notification"
                  >
                    🗑️
                  </button>
                </div>
                
                {!notification.read && <div className="unread-indicator"></div>}
              </div>
            ))
          )}
        </div>

        {/* Bulk Actions */}
        {notifications.length > 0 && (
          <div className="bulk-actions">
            <button className="clear-all-btn" onClick={clearAll}>
              <span className="action-icon">🗑️</span>
              Clear All Notifications
            </button>
          </div>
        )}

        {/* Stats */}
        <div className="notification-stats">
          <div className="stat-item">
            <span className="stat-number">{notifications.length}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-item">
            <span className="stat-number unread">{unreadCount}</span>
            <span className="stat-label">Unread</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{notifications.filter(n => n.type === 'alert').length}</span>
            <span className="stat-label">Alerts</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notifications;