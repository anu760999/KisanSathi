import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./MarketPrices.css";

const MarketPrices = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("prices");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedCrop, setSelectedCrop] = useState("all");
  const [timeRange, setTimeRange] = useState("weekly");
  const [searchQuery, setSearchQuery] = useState("");

  // Sample market data
  const [marketData, setMarketData] = useState({
    prices: [
      {
        id: 1,
        crop: "Tomato",
        price: "₹45/kg",
        change: "+8.5%",
        trend: "up",
        market: "Delhi Mandi",
        region: "North",
        quality: "A Grade",
        lastUpdated: "2 hours ago",
        volume: "12,500 kg",
        demand: "High",
        icon: "🍅"
      },
      {
        id: 2,
        crop: "Rice",
        price: "₹32/kg",
        change: "+3.2%",
        trend: "up",
        market: "Punjab Mandi",
        region: "North",
        quality: "Basmati",
        lastUpdated: "1 hour ago",
        volume: "85,000 kg",
        demand: "Very High",
        icon: "🌾"
      },
      {
        id: 3,
        crop: "Wheat",
        price: "₹28/kg",
        change: "-2.1%",
        trend: "down",
        market: "UP Mandi",
        region: "North",
        quality: "Premium",
        lastUpdated: "3 hours ago",
        volume: "120,000 kg",
        demand: "Medium",
        icon: "🌾"
      },
      {
        id: 4,
        crop: "Potato",
        price: "₹22/kg",
        change: "+5.7%",
        trend: "up",
        market: "Bengal Mandi",
        region: "East",
        quality: "Fresh",
        lastUpdated: "4 hours ago",
        volume: "65,000 kg",
        demand: "High",
        icon: "🥔"
      },
      {
        id: 5,
        crop: "Onion",
        price: "₹38/kg",
        change: "-4.3%",
        trend: "down",
        market: "Maharashtra Mandi",
        region: "West",
        quality: "Medium",
        lastUpdated: "30 minutes ago",
        volume: "45,000 kg",
        demand: "Medium",
        icon: "🧅"
      },
      {
        id: 6,
        crop: "Corn",
        price: "₹26/kg",
        change: "+1.8%",
        trend: "up",
        market: "Karnataka Mandi",
        region: "South",
        quality: "Sweet Corn",
        lastUpdated: "2 hours ago",
        volume: "35,000 kg",
        demand: "Low",
        icon: "🌽"
      }
    ],
    trends: {
      weekly: [
        { day: "Mon", tomato: 42, rice: 30, wheat: 29, potato: 20, onion: 40, corn: 25 },
        { day: "Tue", tomato: 43, rice: 31, wheat: 28, potato: 21, onion: 39, corn: 25 },
        { day: "Wed", tomato: 44, rice: 31, wheat: 28, potato: 22, onion: 38, corn: 26 },
        { day: "Thu", tomato: 45, rice: 32, wheat: 28, potato: 22, onion: 38, corn: 26 },
        { day: "Fri", tomato: 46, rice: 32, wheat: 27, potato: 23, onion: 37, corn: 26 },
        { day: "Sat", tomato: 45, rice: 33, wheat: 27, potato: 23, onion: 37, corn: 27 },
        { day: "Sun", tomato: 45, rice: 32, wheat: 28, potato: 22, onion: 38, corn: 26 }
      ],
      monthly: [
        { week: "W1", tomato: 40, rice: 29, wheat: 30, potato: 18, onion: 42, corn: 24 },
        { week: "W2", tomato: 42, rice: 30, wheat: 29, potato: 20, onion: 40, corn: 25 },
        { week: "W3", tomato: 44, rice: 31, wheat: 28, potato: 22, onion: 38, corn: 26 },
        { week: "W4", tomato: 45, rice: 32, wheat: 28, potato: 22, onion: 38, corn: 26 }
      ]
    },
    alerts: [
      {
        id: 1,
        type: "price_drop",
        crop: "Wheat",
        message: "Wheat prices dropped by 8% in your region",
        severity: "medium",
        time: "2 hours ago",
        action: "Consider holding stock"
      },
      {
        id: 2,
        type: "price_surge",
        crop: "Tomato",
        message: "Tomato prices surged by 15% in neighboring markets",
        severity: "high",
        time: "5 hours ago",
        action: "Good time to sell"
      },
      {
        id: 3,
        type: "demand_alert",
        crop: "Rice",
        message: "High demand for Basmati rice in export markets",
        severity: "high",
        time: "1 day ago",
        action: "Contact exporters"
      }
    ],
    predictions: [
      {
        crop: "Tomato",
        prediction: "Prices expected to rise by 10-15% next week",
        confidence: 85,
        reason: "Reduced supply due to weather conditions",
        recommendation: "Hold stock for better prices"
      },
      {
        crop: "Wheat",
        prediction: "Stable prices with slight downward trend",
        confidence: 72,
        reason: "Increased imports affecting local markets",
        recommendation: "Sell in current market"
      },
      {
        crop: "Potato",
        prediction: "Moderate price increase expected",
        confidence: 78,
        reason: "Festival season demand",
        recommendation: "Wait for 2-3 days"
      }
    ],
    regions: ["All Regions", "North", "South", "East", "West"],
    crops: ["All Crops", "Tomato", "Rice", "Wheat", "Potato", "Onion", "Corn"]
  });

  // Filter data based on selections
  const filteredPrices = marketData.prices.filter(item => {
    const regionMatch = selectedRegion === "all" || item.region === selectedRegion;
    const cropMatch = selectedCrop === "all" || item.crop.toLowerCase() === selectedCrop.toLowerCase();
    const searchMatch = item.crop.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      item.market.toLowerCase().includes(searchQuery.toLowerCase());
    return regionMatch && cropMatch && searchMatch;
  });

  const getTrendColor = (trend) => {
    return trend === "up" ? "#4caf50" : "#f44336";
  };

  const getDemandColor = (demand) => {
    switch (demand) {
      case "Very High": return "#4caf50";
      case "High": return "#8bc34a";
      case "Medium": return "#ff9800";
      case "Low": return "#f44336";
      default: return "#666";
    }
  };

  const renderPriceChart = () => {
    const data = marketData.trends[timeRange];
    const crops = ["tomato", "rice", "wheat", "potato", "onion", "corn"];
    const colors = ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4", "#feca57", "#ff9ff3"];

    return (
      <div className="price-chart">
        <div className="chart-container">
          <div className="chart-y-axis">
            <span>₹50</span>
            <span>₹40</span>
            <span>₹30</span>
            <span>₹20</span>
            <span>₹10</span>
            <span>₹0</span>
          </div>
          <div className="chart-content">
            <div className="chart-grid">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="grid-line"></div>
              ))}
            </div>
            <div className="chart-lines">
              {crops.map((crop, cropIndex) => (
                <div key={crop} className="chart-line">
                  {data.map((point, index) => (
                    <div
                      key={index}
                      className="data-point"
                      style={{
                        left: `${(index / (data.length - 1)) * 100}%`,
                        bottom: `${(point[crop] / 50) * 100}%`,
                        backgroundColor: colors[cropIndex]
                      }}
                    >
                      <div className="point-tooltip">
                        {point[crop]}₹
                      </div>
                    </div>
                  ))}
                  {data.map((point, index) => {
                    if (index === 0) return null;
                    const prevPoint = data[index - 1];
                    return (
                      <div
                        key={index}
                        className="line-segment"
                        style={{
                          left: `${((index - 1) / (data.length - 1)) * 100}%`,
                          width: `${(1 / (data.length - 1)) * 100}%`,
                          height: '2px',
                          background: colors[cropIndex],
                          position: 'absolute',
                          bottom: `${(prevPoint[crop] / 50) * 100}%`,
                          transform: `rotate(${Math.atan2(
                            point[crop] - prevPoint[crop],
                            (1 / (data.length - 1)) * 100
                          )}rad)`,
                          transformOrigin: 'left center'
                        }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="chart-x-axis">
              {data.map((point, index) => (
                <div key={index} className="x-label">
                  {timeRange === "weekly" ? point.day : point.week}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="chart-legend">
          {crops.map((crop, index) => (
            <div key={crop} className="legend-item">
              <span 
                className="legend-color" 
                style={{ backgroundColor: colors[index] }}
              ></span>
              <span className="legend-label">
                {crop.charAt(0).toUpperCase() + crop.slice(1)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const calculateMarketInsights = () => {
    const insights = [
      {
        title: "Best Selling Crops",
        data: filteredPrices
          .sort((a, b) => parseFloat(b.change) - parseFloat(a.change))
          .slice(0, 3)
          .map(item => ({ crop: item.crop, change: item.change }))
      },
      {
        title: "Highest Demand",
        data: filteredPrices
          .filter(item => item.demand === "Very High" || item.demand === "High")
          .slice(0, 3)
          .map(item => ({ crop: item.crop, demand: item.demand }))
      },
      {
        title: "Regional Highlights",
        data: marketData.regions
          .filter(region => region !== "All Regions")
          .map(region => {
            const regionPrices = marketData.prices.filter(p => p.region === region);
            const avgChange = regionPrices.reduce((sum, p) => 
              sum + parseFloat(p.change), 0) / regionPrices.length;
            return { region, change: avgChange.toFixed(1) + '%' };
          })
      }
    ];
    return insights;
  };

  const marketInsights = calculateMarketInsights();

  return (
    <div className="market-prices-container">
      {/* Sidebar */}
      <aside className="market-sidebar">
        <div className="sidebar-header">
          <div className="logo-container" onClick={() => navigate("/Home")}>
            <div className="logo-icon">🌾</div>
            <h2 className="sidebar-logo">KisanSathi</h2>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          <ul className="sidebar-menu">
            <li className="menu-item" onClick={() => navigate("/Home")}>
              <span className="menu-icon">🏠</span>
              <span className="menu-text">Home</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Profile")}>
              <span className="menu-icon">👤</span>
              <span className="menu-text">Profile</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Cropdisease")}>
              <span className="menu-icon">🌿</span>
              <span className="menu-text">Crop Disease</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Analytics")}>
              <span className="menu-icon">📊</span>
              <span className="menu-text">Analytics</span>
            </li>
            <li className="menu-item active" onClick={() => navigate("/Market")}>
              <span className="menu-icon">💰</span>
              <span className="menu-text">Market Prices</span>
            </li>
          </ul>

          <div className="sidebar-divider"></div>
          
          <ul className="sidebar-menu secondary-menu">
            <li className="menu-item" onClick={() => navigate("/Expert")}>
              <span className="menu-icon">💬</span>
              <span className="menu-text">Expert Help</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Help")}>
              <span className="menu-icon">❓</span>
              <span className="menu-text">Help & Support</span>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="market-main-content">
        {/* Top Navigation */}
        <header className="market-top-nav">
          <div className="nav-left">
            <h1 className="page-title">Market Prices</h1>
            <p className="page-subtitle">Real-time crop prices and market insights</p>
          </div>
          <div className="nav-right">
            <div className="search-bar">
              <input 
                type="text" 
                placeholder="Search crops, markets..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <span className="search-icon">🔍</span>
            </div>
            <button className="nav-btn" onClick={() => navigate("/Home")}>
              <span className="btn-icon">🏠</span>
              Back to Home
            </button>
          </div>
        </header>

        <div className="market-content">
          {/* Quick Stats */}
          <div className="market-stats">
            <div className="stat-card">
              <div className="stat-icon">📈</div>
              <div className="stat-content">
                <div className="stat-value">12</div>
                <div className="stat-label">Markets Tracked</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🌾</div>
              <div className="stat-content">
                <div className="stat-value">24</div>
                <div className="stat-label">Crops Monitored</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🔄</div>
              <div className="stat-content">
                <div className="stat-value">Live</div>
                <div className="stat-label">Price Updates</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⚡</div>
              <div className="stat-content">
                <div className="stat-value">15 min</div>
                <div className="stat-label">Update Frequency</div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="market-filters">
            <div className="filter-group">
              <label className="filter-label">Region</label>
              <select 
                value={selectedRegion} 
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="filter-select"
              >
                {marketData.regions.map(region => (
                  <option key={region} value={region === "All Regions" ? "all" : region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>
            <div className="filter-group">
              <label className="filter-label">Crop</label>
              <select 
                value={selectedCrop} 
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="filter-select"
              >
                {marketData.crops.map(crop => (
                  <option key={crop} value={crop === "All Crops" ? "all" : crop}>
                    {crop}
                  </option>
                ))}
              </select>
            </div>
            <div className="filter-group">
              <label className="filter-label">Time Range</label>
              <select 
                value={timeRange} 
                onChange={(e) => setTimeRange(e.target.value)}
                className="filter-select"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="market-tabs">
            <div className="tab-header">
              <button 
                className={`tab-btn ${activeTab === "prices" ? "active" : ""}`}
                onClick={() => setActiveTab("prices")}
              >
                💰 Current Prices
              </button>
              <button 
                className={`tab-btn ${activeTab === "trends" ? "active" : ""}`}
                onClick={() => setActiveTab("trends")}
              >
                📈 Price Trends
              </button>
              <button 
                className={`tab-btn ${activeTab === "alerts" ? "active" : ""}`}
                onClick={() => setActiveTab("alerts")}
              >
                ⚡ Market Alerts
              </button>
              <button 
                className={`tab-btn ${activeTab === "predictions" ? "active" : ""}`}
                onClick={() => setActiveTab("predictions")}
              >
                🔮 Price Predictions
              </button>
            </div>

            <div className="tab-content">
              {/* Current Prices Tab */}
              {activeTab === "prices" && (
                <div className="prices-tab">
                  <div className="prices-header">
                    <h2>💰 Current Market Prices</h2>
                    <p>Real-time prices from major agricultural markets</p>
                  </div>
                  <div className="prices-grid">
                    {filteredPrices.map((item) => (
                      <div key={item.id} className="price-card">
                        <div className="price-header">
                          <div className="crop-info">
                            <div className="crop-icon">{item.icon}</div>
                            <div className="crop-details">
                              <h3>{item.crop}</h3>
                              <span className="market-name">{item.market}</span>
                            </div>
                          </div>
                          <div className="price-trend">
                            <div 
                              className={`trend-indicator ${item.trend}`}
                              style={{ color: getTrendColor(item.trend) }}
                            >
                              {item.trend === "up" ? "↗" : "↘"} {item.change}
                            </div>
                          </div>
                        </div>
                        <div className="price-content">
                          <div className="price-value">{item.price}</div>
                          <div className="price-meta">
                            <div className="meta-item">
                              <span className="meta-label">Quality</span>
                              <span className="meta-value">{item.quality}</span>
                            </div>
                            <div className="meta-item">
                              <span className="meta-label">Volume</span>
                              <span className="meta-value">{item.volume}</span>
                            </div>
                            <div className="meta-item">
                              <span className="meta-label">Demand</span>
                              <span 
                                className="meta-value demand"
                                style={{ color: getDemandColor(item.demand) }}
                              >
                                {item.demand}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="price-footer">
                          <span className="update-time">{item.lastUpdated}</span>
                          <span className="region-badge">{item.region}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Trends Tab */}
              {activeTab === "trends" && (
                <div className="trends-tab">
                  <div className="trends-header">
                    <h2>📈 Price Trends Analysis</h2>
                    <p>Historical price data and market trends</p>
                  </div>
                  <div className="trends-content">
                    <div className="trends-chart">
                      {renderPriceChart()}
                    </div>
                    <div className="trends-insights">
                      <h3>📊 Market Insights</h3>
                      <div className="insights-grid">
                        {marketInsights.map((insight, index) => (
                          <div key={index} className="insight-card">
                            <h4>{insight.title}</h4>
                            <div className="insight-list">
                              {insight.data.map((item, itemIndex) => (
                                <div key={itemIndex} className="insight-item">
                                  <span className="item-name">
                                    {item.crop || item.region}
                                  </span>
                                  <span 
                                    className="item-value"
                                    style={{ 
                                      color: item.change && item.change.includes('+') ? '#4caf50' : 
                                             item.change && item.change.includes('-') ? '#f44336' : '#666'
                                    }}
                                  >
                                    {item.change || item.demand}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Market Alerts Tab */}
              {activeTab === "alerts" && (
                <div className="alerts-tab">
                  <div className="alerts-header">
                    <h2>⚡ Market Alerts</h2>
                    <p>Important price movements and opportunities</p>
                  </div>
                  <div className="alerts-list">
                    {marketData.alerts.map((alert) => (
                      <div key={alert.id} className={`alert-card ${alert.severity}`}>
                        <div className="alert-icon">
                          {alert.severity === "high" ? "🔴" : 
                           alert.severity === "medium" ? "🟡" : "🔵"}
                        </div>
                        <div className="alert-content">
                          <div className="alert-header">
                            <h4>{alert.crop} - {alert.type.replace('_', ' ').toUpperCase()}</h4>
                            <span className="alert-time">{alert.time}</span>
                          </div>
                          <p className="alert-message">{alert.message}</p>
                          <div className="alert-action">
                            <span className="action-text">{alert.action}</span>
                            <button className="action-btn">View Details</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="alerts-stats">
                    <div className="alert-stat">
                      <div className="stat-value">3</div>
                      <div className="stat-label">Active Alerts</div>
                    </div>
                    <div className="alert-stat">
                      <div className="stat-value">12</div>
                      <div className="stat-label">Alerts This Week</div>
                    </div>
                    <div className="alert-stat">
                      <div className="stat-value">85%</div>
                      <div className="stat-label">Accuracy Rate</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Price Predictions Tab */}
              {activeTab === "predictions" && (
                <div className="predictions-tab">
                  <div className="predictions-header">
                    <h2>🔮 Price Predictions</h2>
                    <p>AI-powered price forecasts for better planning</p>
                  </div>
                  <div className="predictions-grid">
                    {marketData.predictions.map((prediction, index) => (
                      <div key={index} className="prediction-card">
                        <div className="prediction-header">
                          <div className="prediction-crop">
                            <div className="crop-icon">🌾</div>
                            <h3>{prediction.crop}</h3>
                          </div>
                          <div className="confidence-score">
                            <div className="score-value">{prediction.confidence}%</div>
                            <div className="score-label">Confidence</div>
                          </div>
                        </div>
                        <div className="prediction-content">
                          <p className="prediction-text">{prediction.prediction}</p>
                          <div className="prediction-reason">
                            <strong>Reason:</strong> {prediction.reason}
                          </div>
                        </div>
                        <div className="prediction-footer">
                          <div className="recommendation">
                            <span className="rec-icon">💡</span>
                            <span className="rec-text">{prediction.recommendation}</span>
                          </div>
                          <button className="prediction-btn">
                            Set Price Alert
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="predictions-info">
                    <div className="info-card">
                      <h4>🎯 Prediction Accuracy</h4>
                      <p>Our AI model achieves 87% accuracy in price predictions based on historical data, weather patterns, and market trends.</p>
                    </div>
                    <div className="info-card">
                      <h4>📅 Best Time to Sell</h4>
                      <p>Based on current trends, the optimal selling window for most crops is between 2-4 days from now.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3>🚀 Quick Actions</h3>
            <div className="action-buttons">
              <button className="action-btn primary">
                <span className="btn-icon">🔔</span>
                Set Price Alerts
              </button>
              <button className="action-btn secondary">
                <span className="btn-icon">📊</span>
                Compare Markets
              </button>
              <button className="action-btn tertiary">
                <span className="btn-icon">💬</span>
                Contact Trader
              </button>
              <button className="action-btn quaternary">
                <span className="btn-icon">📈</span>
                Export Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketPrices;