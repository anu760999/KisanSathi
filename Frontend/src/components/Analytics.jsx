import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Analytics.css";

const Analytics = () => {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState("monthly");
  const [selectedCrop, setSelectedCrop] = useState("all");
  const [activeChart, setActiveChart] = useState("health");

  // Sample analytics data
  const [analyticsData, setAnalyticsData] = useState({
    overview: {
      totalScans: 156,
      healthyCrops: 89,
      diseasesDetected: 42,
      accuracyRate: 94.2,
      avgResponseTime: "2.3s"
    },
    crops: [
      { name: "Tomato", health: 85, scans: 47, diseases: 12, yield: 78 },
      { name: "Rice", health: 92, scans: 38, diseases: 5, yield: 85 },
      { name: "Wheat", health: 78, scans: 32, diseases: 8, yield: 72 },
      { name: "Corn", health: 88, scans: 25, diseases: 3, yield: 81 },
      { name: "Potato", health: 82, scans: 14, diseases: 6, yield: 76 }
    ],
    trends: {
      monthly: [65, 72, 78, 82, 85, 88, 84, 86, 89, 87, 85, 88],
      weekly: [82, 85, 87, 89, 86, 88, 90],
      daily: [85, 86, 87, 88, 89, 90, 88, 87, 89, 91, 90, 89, 88, 90, 91]
    },
    predictions: [
      { crop: "Tomato", prediction: "Good Yield", confidence: 85, risk: "Low" },
      { crop: "Rice", prediction: "Excellent Yield", confidence: 92, risk: "Very Low" },
      { crop: "Wheat", prediction: "Average Yield", confidence: 78, risk: "Medium" },
      { crop: "Corn", prediction: "Good Yield", confidence: 84, risk: "Low" }
    ],
    insights: [
      {
        type: "success",
        title: "High Tomato Health",
        description: "Your tomato crops are showing excellent health scores",
        impact: "Positive",
        recommendation: "Continue current practices"
      },
      {
        type: "warning",
        title: "Wheat Nutrient Deficiency",
        description: "Wheat crops showing signs of nitrogen deficiency",
        impact: "Medium",
        recommendation: "Apply nitrogen-rich fertilizer"
      },
      {
        type: "info",
        title: "Optimal Weather Conditions",
        description: "Perfect conditions for rice cultivation this week",
        impact: "Positive",
        recommendation: "Consider expanding rice plantation"
      }
    ]
  });

  // Simulate data loading
  useEffect(() => {
    // In a real app, this would be an API call
    const timer = setTimeout(() => {
      // Data is already set, just simulating loading
    }, 1000);
    return () => clearTimeout(timer);
  }, [timeRange]);

  const getTrendData = () => {
    return analyticsData.trends[timeRange] || analyticsData.trends.monthly;
  };

  const getFilteredCrops = () => {
    if (selectedCrop === "all") return analyticsData.crops;
    return analyticsData.crops.filter(crop => crop.name.toLowerCase() === selectedCrop.toLowerCase());
  };

  const calculateHealthScore = () => {
    const crops = getFilteredCrops();
    const avgHealth = crops.reduce((sum, crop) => sum + crop.health, 0) / crops.length;
    return Math.round(avgHealth);
  };

  const getHealthStatus = (score) => {
    if (score >= 90) return { status: "Excellent", color: "#4caf50", icon: "⭐" };
    if (score >= 80) return { status: "Good", color: "#8bc34a", icon: "👍" };
    if (score >= 70) return { status: "Fair", color: "#ff9800", icon: "⚠️" };
    return { status: "Poor", color: "#f44336", icon: "🔴" };
  };

  const renderBarChart = (data, color) => {
    const maxValue = Math.max(...data);
    return (
      <div className="bar-chart">
        {data.map((value, index) => (
          <div key={index} className="bar-container">
            <div
              className="bar"
              style={{
                height: `${(value / maxValue) * 100}%`,
                background: color
              }}
            >
              <span className="bar-value">{value}%</span>
            </div>
            <span className="bar-label">
              {timeRange === "monthly" ? `M${index + 1}` : 
               timeRange === "weekly" ? `Day ${index + 1}` : `H${index + 1}`}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const renderPieChart = (data, colors) => {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    let currentAngle = 0;

    return (
      <div className="pie-chart">
        <svg width="200" height="200" viewBox="0 0 200 200">
          {data.map((item, index) => {
            const percentage = (item.value / total) * 100;
            const angle = (percentage / 100) * 360;
            const largeArc = percentage > 50 ? 1 : 0;
            
            const x1 = 100 + 80 * Math.cos(currentAngle * Math.PI / 180);
            const y1 = 100 + 80 * Math.sin(currentAngle * Math.PI / 180);
            const x2 = 100 + 80 * Math.cos((currentAngle + angle) * Math.PI / 180);
            const y2 = 100 + 80 * Math.sin((currentAngle + angle) * Math.PI / 180);

            const path = `M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`;
            
            const slice = (
              <path
                key={index}
                d={path}
                fill={colors[index % colors.length]}
                stroke="#fff"
                strokeWidth="2"
                className="pie-slice"
              />
            );
            
            currentAngle += angle;
            return slice;
          })}
        </svg>
        <div className="pie-legend">
          {data.map((item, index) => (
            <div key={index} className="legend-item">
              <span 
                className="legend-color" 
                style={{ backgroundColor: colors[index % colors.length] }}
              ></span>
              <span className="legend-label">{item.name}</span>
              <span className="legend-value">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const cropDistribution = [
    { name: "Tomato", value: 30 },
    { name: "Rice", value: 25 },
    { name: "Wheat", value: 20 },
    { name: "Corn", value: 15 },
    { name: "Others", value: 10 }
  ];

  const diseaseDistribution = [
    { name: "Early Blight", value: 35 },
    { name: "Powdery Mildew", value: 25 },
    { name: "Rust", value: 20 },
    { name: "Bacterial Wilt", value: 15 },
    { name: "Others", value: 5 }
  ];

  const pieColors = ["#4caf50", "#8bc34a", "#ff9800", "#ff5722", "#795548"];

  return (
    <div className="analytics-container">
      {/* Sidebar */}
      <aside className="analytics-sidebar">
        <div className="sidebar-header">
          <div className="logo-container" onClick={() => navigate("/Home")}>
            <div className="logo-icon">🌾</div>
            <h2 className="sidebar-logo">KisanSathi</h2>
          </div>
        </div>
        
        <nav className="sidebar-nav">
          <ul className="sidebar-menu">
            <li className="menu-item" onClick={() => navigate("/Profile")}>
              <span className="menu-icon">👤</span>
              <span className="menu-text">Profile</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Home")}>
              <span className="menu-icon">🏠</span>
              <span className="menu-text">Home</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Cropdisease")}>
              <span className="menu-icon">🌿</span>
              <span className="menu-text">Crop Disease</span>
            </li>
            <li className="menu-item active" onClick={() => navigate("/Analytics")}>
              <span className="menu-icon">📊</span>
              <span className="menu-text">Analytics</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Market")}>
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
      <div className="analytics-main-content">
        {/* Top Navigation */}
        <header className="analytics-top-nav">
          <div className="nav-left">
            <h1 className="page-title">Farm Analytics</h1>
            <p className="page-subtitle">AI-powered insights and performance metrics</p>
          </div>
          <div className="nav-right">
            <div className="time-filter">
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
            <button className="nav-btn" onClick={() => navigate("/Home")}>
              <span className="btn-icon">🏠</span>
              Back to Home
            </button>
          </div>
        </header>

        <div className="analytics-content">
          {/* Overview Cards */}
          <div className="overview-cards">
            <div className="overview-card primary">
              <div className="card-icon">📈</div>
              <div className="card-content">
                <div className="card-value">{analyticsData.overview.totalScans}</div>
                <div className="card-label">Total Scans</div>
                <div className="card-trend positive">+12% ↗</div>
              </div>
            </div>
            
            <div className="overview-card success">
              <div className="card-icon">✅</div>
              <div className="card-content">
                <div className="card-value">{analyticsData.overview.healthyCrops}</div>
                <div className="card-label">Healthy Crops</div>
                <div className="card-trend positive">+8% ↗</div>
              </div>
            </div>
            
            <div className="overview-card warning">
              <div className="card-icon">🦠</div>
              <div className="card-content">
                <div className="card-value">{analyticsData.overview.diseasesDetected}</div>
                <div className="card-label">Diseases Found</div>
                <div className="card-trend negative">-5% ↘</div>
              </div>
            </div>
            
            <div className="overview-card info">
              <div className="card-icon">🎯</div>
              <div className="card-content">
                <div className="card-value">{analyticsData.overview.accuracyRate}%</div>
                <div className="card-label">AI Accuracy</div>
                <div className="card-trend positive">+2% ↗</div>
              </div>
            </div>
          </div>

          {/* Main Analytics Grid */}
          <div className="analytics-grid">
            {/* Left Column */}
            <div className="left-column">
              {/* Health Score Card */}
              <div className="analytics-card health-score-card">
                <div className="card-header">
                  <h3>🌱 Overall Health Score</h3>
                  <div className="crop-filter">
                    <select 
                      value={selectedCrop} 
                      onChange={(e) => setSelectedCrop(e.target.value)}
                      className="filter-select small"
                    >
                      <option value="all">All Crops</option>
                      {analyticsData.crops.map(crop => (
                        <option key={crop.name} value={crop.name}>{crop.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="health-score-content">
                  <div className="score-display">
                    <div className="score-circle">
                      <div className="score-value">{calculateHealthScore()}%</div>
                      <div className="score-label">Health Score</div>
                    </div>
                    <div className="score-details">
                      <div className="score-status">
                        {getHealthStatus(calculateHealthScore()).icon}
                        <span style={{ color: getHealthStatus(calculateHealthScore()).color }}>
                          {getHealthStatus(calculateHealthScore()).status}
                        </span>
                      </div>
                      <div className="score-comparison">
                        <span className="comparison-value">+5%</span>
                        <span className="comparison-label">vs last month</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Crop Performance */}
              <div className="analytics-card">
                <div className="card-header">
                  <h3>📊 Crop Performance</h3>
                  <div className="chart-actions">
                    <button 
                      className={`chart-btn ${activeChart === "health" ? "active" : ""}`}
                      onClick={() => setActiveChart("health")}
                    >
                      Health
                    </button>
                    <button 
                      className={`chart-btn ${activeChart === "yield" ? "active" : ""}`}
                      onClick={() => setActiveChart("yield")}
                    >
                      Yield
                    </button>
                  </div>
                </div>
                <div className="performance-chart">
                  {activeChart === "health" ? (
                    <div className="bar-chart-container">
                      {analyticsData.crops.map((crop, index) => (
                        <div key={crop.name} className="performance-bar">
                          <div className="bar-label">{crop.name}</div>
                          <div className="bar-track">
                            <div 
                              className="bar-fill health"
                              style={{ width: `${crop.health}%` }}
                            >
                              <span className="bar-value">{crop.health}%</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bar-chart-container">
                      {analyticsData.crops.map((crop, index) => (
                        <div key={crop.name} className="performance-bar">
                          <div className="bar-label">{crop.name}</div>
                          <div className="bar-track">
                            <div 
                              className="bar-fill yield"
                              style={{ width: `${crop.yield}%` }}
                            >
                              <span className="bar-value">{crop.yield}%</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* AI Predictions */}
              <div className="analytics-card predictions-card">
                <div className="card-header">
                  <h3>🔮 Yield Predictions</h3>
                  <span className="card-badge">AI Powered</span>
                </div>
                <div className="predictions-list">
                  {analyticsData.predictions.map((prediction, index) => (
                    <div key={index} className="prediction-item">
                      <div className="prediction-crop">
                        <div className="crop-icon">🌾</div>
                        <div className="crop-info">
                          <div className="crop-name">{prediction.crop}</div>
                          <div className="prediction-text">{prediction.prediction}</div>
                        </div>
                      </div>
                      <div className="prediction-metrics">
                        <div className="confidence">
                          <div className="confidence-value">{prediction.confidence}%</div>
                          <div className="confidence-label">Confidence</div>
                        </div>
                        <div className={`risk-badge ${prediction.risk.toLowerCase().replace(' ', '-')}`}>
                          {prediction.risk} Risk
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="right-column">
              {/* Trends Chart */}
              <div className="analytics-card trends-card">
                <div className="card-header">
                  <h3>📈 Health Trends</h3>
                  <div className="trend-actions">
                    <button 
                      className={`trend-btn ${timeRange === "daily" ? "active" : ""}`}
                      onClick={() => setTimeRange("daily")}
                    >
                      Day
                    </button>
                    <button 
                      className={`trend-btn ${timeRange === "weekly" ? "active" : ""}`}
                      onClick={() => setTimeRange("weekly")}
                    >
                      Week
                    </button>
                    <button 
                      className={`trend-btn ${timeRange === "monthly" ? "active" : ""}`}
                      onClick={() => setTimeRange("monthly")}
                    >
                      Month
                    </button>
                  </div>
                </div>
                <div className="trends-chart">
                  {renderBarChart(getTrendData(), "linear-gradient(180deg, #4caf50, #2e7d32)")}
                </div>
                <div className="trends-stats">
                  <div className="trend-stat">
                    <div className="stat-value">+8.5%</div>
                    <div className="stat-label">Growth</div>
                  </div>
                  <div className="trend-stat">
                    <div className="stat-value">{Math.min(...getTrendData())}%</div>
                    <div className="stat-label">Lowest</div>
                  </div>
                  <div className="trend-stat">
                    <div className="stat-value">{Math.max(...getTrendData())}%</div>
                    <div className="stat-label">Highest</div>
                  </div>
                </div>
              </div>

              {/* Distribution Charts */}
              <div className="analytics-card distribution-card">
                <div className="card-header">
                  <h3>📋 Distribution Analysis</h3>
                </div>
                <div className="distribution-charts">
                  <div className="distribution-section">
                    <h4>Crop Distribution</h4>
                    {renderPieChart(cropDistribution, pieColors)}
                  </div>
                  <div className="distribution-section">
                    <h4>Disease Distribution</h4>
                    {renderPieChart(diseaseDistribution, pieColors)}
                  </div>
                </div>
              </div>

              {/* Smart Insights */}
              <div className="analytics-card insights-card">
                <div className="card-header">
                  <h3>💡 Smart Insights</h3>
                  <span className="insights-badge">{analyticsData.insights.length}</span>
                </div>
                <div className="insights-list">
                  {analyticsData.insights.map((insight, index) => (
                    <div key={index} className={`insight-item ${insight.type}`}>
                      <div className="insight-icon">
                        {insight.type === "success" ? "✅" : 
                         insight.type === "warning" ? "⚠️" : "ℹ️"}
                      </div>
                      <div className="insight-content">
                        <div className="insight-title">{insight.title}</div>
                        <div className="insight-description">{insight.description}</div>
                        <div className="insight-meta">
                          <span className="impact">Impact: {insight.impact}</span>
                          <span className="recommendation">{insight.recommendation}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section - Detailed Metrics */}
          <div className="detailed-metrics">
            <div className="metrics-header">
              <h2>📋 Detailed Crop Metrics</h2>
              <p>Comprehensive analysis of each crop's performance</p>
            </div>
            <div className="metrics-table">
              <div className="table-header">
                <div className="table-col">Crop</div>
                <div className="table-col">Health Score</div>
                <div className="table-col">Total Scans</div>
                <div className="table-col">Diseases</div>
                <div className="table-col">Yield Potential</div>
                <div className="table-col">Trend</div>
              </div>
              <div className="table-body">
                {analyticsData.crops.map((crop, index) => (
                  <div key={crop.name} className="table-row">
                    <div className="table-col crop-name">
                      <span className="crop-icon">🌾</span>
                      {crop.name}
                    </div>
                    <div className="table-col">
                      <div className="score-bar">
                        <div 
                          className="score-fill"
                          style={{ width: `${crop.health}%` }}
                        ></div>
                        <span className="score-text">{crop.health}%</span>
                      </div>
                    </div>
                    <div className="table-col">{crop.scans}</div>
                    <div className="table-col">
                      <span className={`disease-count ${crop.diseases > 5 ? 'high' : 'low'}`}>
                        {crop.diseases}
                      </span>
                    </div>
                    <div className="table-col">
                      <div className="yield-indicator">
                        <div 
                          className="yield-bar"
                          style={{ width: `${crop.yield}%` }}
                        ></div>
                        <span className="yield-text">{crop.yield}%</span>
                      </div>
                    </div>
                    <div className="table-col">
                      <span className={`trend-indicator ${crop.health > 80 ? 'positive' : 'negative'}`}>
                        {crop.health > 80 ? '↗ Improving' : '↘ Needs Attention'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;