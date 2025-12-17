import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Cropdisease.css";

const Cropdisease = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("scanner");
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [selectedDisease, setSelectedDisease] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  // Sample diseases data
  const commonDiseases = [
    {
      id: 1,
      name: "Tomato Early Blight",
      crop: "Tomato",
      severity: "Moderate",
      symptoms: ["Brown spots on leaves", "Yellow halos", "Leaf drop"],
      prevention: ["Rotate crops", "Use fungicides", "Remove infected plants"],
      treatment: "Copper-based fungicides",
      image: "🍅",
      risk: "medium"
    },
    {
      id: 2,
      name: "Rice Blast",
      crop: "Rice",
      severity: "High",
      symptoms: ["Diamond-shaped lesions", "White to gray centers", "Node rot"],
      prevention: ["Resistant varieties", "Proper spacing", "Water management"],
      treatment: "Systemic fungicides",
      image: "🌾",
      risk: "high"
    },
    {
      id: 3,
      name: "Powdery Mildew",
      crop: "Multiple Crops",
      severity: "Low",
      symptoms: ["White powdery spots", "Leaf curling", "Stunted growth"],
      prevention: ["Good air circulation", "Avoid overhead watering", "Proper spacing"],
      treatment: "Sulfur-based fungicides",
      image: "🍃",
      risk: "low"
    },
    {
      id: 4,
      name: "Bacterial Wilt",
      crop: "Tomato, Potato",
      severity: "High",
      symptoms: ["Rapid wilting", "Brown stems", "Sticky ooze"],
      prevention: ["Soil sterilization", "Crop rotation", "Clean equipment"],
      treatment: "No effective chemical treatment",
      image: "🥔",
      risk: "high"
    }
  ];

  const recentScans = [
    { id: 1, crop: "Tomato", disease: "Early Blight", date: "2 hours ago", status: "detected", confidence: "92%" },
    { id: 2, crop: "Rice", disease: "Healthy", date: "1 day ago", status: "healthy", confidence: "98%" },
    { id: 3, crop: "Corn", disease: "Nutrient Deficiency", date: "3 days ago", status: "warning", confidence: "85%" },
    { id: 4, crop: "Wheat", disease: "Rust", date: "1 week ago", status: "detected", confidence: "89%" }
  ];

  // Camera functions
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
        setActiveTab("results");
        setSelectedDisease(commonDiseases[0]);
        alert("Scan complete! Tomato Early Blight detected with 92% confidence.");
      }, 2000);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    setShowCamera(false);
  };

  const closeCamera = () => {
    stopCamera();
    setShowCamera(false);
    setScanning(false);
    setCapturedImage(null);
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    startCamera();
  };

  const filteredDiseases = commonDiseases.filter(disease =>
    disease.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    disease.crop.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="crop-disease-container">
      {/* Sidebar */}
      <aside className="disease-sidebar">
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
            <li className="menu-item active" onClick={() => navigate("/Cropdisease")}>
              <span className="menu-icon">🌿</span>
              <span className="menu-text">Crop Disease</span>
            </li>
            <li className="menu-item" onClick={() => navigate("/Analytics")}>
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
      <div className="disease-main-content">
        {/* Top Navigation */}
        <header className="disease-top-nav">
          <div className="nav-left">
            <h1 className="page-title">Crop Disease Detection</h1>
            <p className="page-subtitle">AI-powered disease identification and treatment solutions</p>
          </div>
          <div className="nav-right">
            <div className="search-bar">
              <input 
                type="text" 
                placeholder="Search diseases, crops..." 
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

        <div className="disease-content">
          {/* Tab Navigation */}
          <div className="disease-tabs">
            <div className="tab-header">
              <button 
                className={`tab-btn ${activeTab === "scanner" ? "active" : ""}`}
                onClick={() => setActiveTab("scanner")}
              >
                📸 AI Scanner
              </button>
              <button 
                className={`tab-btn ${activeTab === "library" ? "active" : ""}`}
                onClick={() => setActiveTab("library")}
              >
                📚 Disease Library
              </button>
              <button 
                className={`tab-btn ${activeTab === "history" ? "active" : ""}`}
                onClick={() => setActiveTab("history")}
              >
                📋 Scan History
              </button>
              <button 
                className={`tab-btn ${activeTab === "results" ? "active" : ""}`}
                onClick={() => setActiveTab("results")}
                disabled={!selectedDisease}
              >
                🔍 Results
              </button>
            </div>

            <div className="tab-content">
              {/* AI Scanner Tab */}
              {activeTab === "scanner" && (
                <div className="scanner-tab">
                  <div className="scanner-container">
                    <div className="scanner-info">
                      <h2>🌿 Smart Crop Scanner</h2>
                      <p>Get instant AI-powered diagnosis for your crops by scanning leaves, stems, or fruits</p>
                      
                      <div className="scanner-features">
                        <div className="feature">
                          <span className="feature-icon">⚡</span>
                          <div className="feature-text">
                            <strong>Instant Results</strong>
                            <span>Get diagnosis in seconds</span>
                          </div>
                        </div>
                        <div className="feature">
                          <span className="feature-icon">🎯</span>
                          <div className="feature-text">
                            <strong>98% Accuracy</strong>
                            <span>Powered by advanced AI</span>
                          </div>
                        </div>
                        <div className="feature">
                          <span className="feature-icon">💡</span>
                          <div className="feature-text">
                            <strong>Smart Solutions</strong>
                            <span>Treatment recommendations</span>
                          </div>
                        </div>
                      </div>

                      <button 
                        className="scan-primary-btn"
                        onClick={startCamera}
                        disabled={scanning}
                      >
                        <span className="btn-icon">📷</span>
                        {scanning ? "Starting Camera..." : "Start Scanning"}
                      </button>
                    </div>

                    <div className="scanner-visual">
                      <div className="scanner-graphic">
                        <div className="phone-mockup">
                          <div className="phone-screen">
                            <div className="scan-animation">
                              <div className="scan-line"></div>
                            </div>
                            <div className="scan-text">Point camera at crop</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="scanner-tips">
                    <h3>💡 Scanning Tips</h3>
                    <div className="tips-grid">
                      <div className="tip-card">
                        <div className="tip-icon">🌞</div>
                        <h4>Good Lighting</h4>
                        <p>Scan in natural daylight for best results</p>
                      </div>
                      <div className="tip-card">
                        <div className="tip-icon">📷</div>
                        <h4>Clear Focus</h4>
                        <p>Keep the camera steady and focused</p>
                      </div>
                      <div className="tip-card">
                        <div className="tip-icon">🍃</div>
                        <h4>Multiple Angles</h4>
                        <p>Scan both sides of leaves</p>
                      </div>
                      <div className="tip-card">
                        <div className="tip-icon">⚡</div>
                        <h4>Quick Scan</h4>
                        <p>Process takes only 2-3 seconds</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Disease Library Tab */}
              {activeTab === "library" && (
                <div className="library-tab">
                  <div className="library-header">
                    <h2>📚 Crop Disease Encyclopedia</h2>
                    <p>Learn about common crop diseases, their symptoms, and prevention methods</p>
                  </div>

                  <div className="disease-grid">
                    {filteredDiseases.map((disease) => (
                      <div 
                        key={disease.id} 
                        className={`disease-card ${disease.risk}`}
                        onClick={() => {
                          setSelectedDisease(disease);
                          setActiveTab("results");
                        }}
                      >
                        <div className="disease-header">
                          <div className="disease-icon">{disease.image}</div>
                          <div className="disease-info">
                            <h3>{disease.name}</h3>
                            <p>{disease.crop}</p>
                          </div>
                          <div className={`severity-badge ${disease.severity.toLowerCase()}`}>
                            {disease.severity}
                          </div>
                        </div>
                        
                        <div className="disease-symptoms">
                          <h4>Symptoms:</h4>
                          <ul>
                            {disease.symptoms.slice(0, 2).map((symptom, index) => (
                              <li key={index}>{symptom}</li>
                            ))}
                            {disease.symptoms.length > 2 && (
                              <li className="more-link">+{disease.symptoms.length - 2} more</li>
                            )}
                          </ul>
                        </div>

                        <div className="disease-action">
                          <button className="view-details-btn">
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Scan History Tab */}
              {activeTab === "history" && (
                <div className="history-tab">
                  <div className="history-header">
                    <h2>📋 Recent Scans</h2>
                    <p>Your crop health monitoring history</p>
                  </div>

                  <div className="scans-list">
                    {recentScans.map((scan) => (
                      <div key={scan.id} className="scan-item">
                        <div className="scan-icon">
                          {scan.status === "healthy" ? "✅" : 
                           scan.status === "warning" ? "⚠️" : "🦠"}
                        </div>
                        <div className="scan-details">
                          <div className="scan-crop">{scan.crop}</div>
                          <div className="scan-disease">{scan.disease}</div>
                          <div className="scan-date">{scan.date}</div>
                        </div>
                        <div className="scan-confidence">
                          <div className="confidence-value">{scan.confidence}</div>
                          <div className="confidence-label">Confidence</div>
                        </div>
                        <button className="scan-action-btn">
                          View Report
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="history-stats">
                    <div className="stat-card">
                      <div className="stat-icon">📊</div>
                      <div className="stat-content">
                        <div className="stat-value">{recentScans.length}</div>
                        <div className="stat-label">Total Scans</div>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">✅</div>
                      <div className="stat-content">
                        <div className="stat-value">2</div>
                        <div className="stat-label">Healthy Crops</div>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">🦠</div>
                      <div className="stat-content">
                        <div className="stat-value">2</div>
                        <div className="stat-label">Diseases Found</div>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">🎯</div>
                      <div className="stat-content">
                        <div className="stat-value">91%</div>
                        <div className="stat-label">Avg. Accuracy</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Results Tab */}
              {activeTab === "results" && selectedDisease && (
                <div className="results-tab">
                  <div className="results-header">
                    <h2>🔍 Scan Results</h2>
                    <p>Detailed analysis and treatment recommendations</p>
                  </div>

                  <div className="results-content">
                    <div className="result-card">
                      <div className="result-header">
                        <div className="disease-badge">
                          <span className="disease-icon">{selectedDisease.image}</span>
                          <div className="disease-title">
                            <h3>{selectedDisease.name}</h3>
                            <span className="crop-type">{selectedDisease.crop}</span>
                          </div>
                        </div>
                        <div className="confidence-score">
                          <div className="score-value">92%</div>
                          <div className="score-label">Confidence</div>
                        </div>
                      </div>

                      <div className="result-details">
                        <div className="detail-section">
                          <h4>📋 Symptoms Identified</h4>
                          <div className="symptoms-list">
                            {selectedDisease.symptoms.map((symptom, index) => (
                              <div key={index} className="symptom-item">
                                <span className="symptom-dot"></span>
                                {symptom}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="detail-section">
                          <h4>🛡️ Prevention Methods</h4>
                          <div className="prevention-list">
                            {selectedDisease.prevention.map((method, index) => (
                              <div key={index} className="prevention-item">
                                <span className="prevention-icon">✅</span>
                                {method}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="detail-section">
                          <h4>💊 Recommended Treatment</h4>
                          <div className="treatment-card">
                            <div className="treatment-icon">💊</div>
                            <div className="treatment-info">
                              <h5>{selectedDisease.treatment}</h5>
                              <p>Apply as directed on package. Repeat after 7-10 days if necessary.</p>
                            </div>
                          </div>
                        </div>

                        <div className="action-buttons">
                          <button className="action-btn primary">
                            <span className="btn-icon">💬</span>
                            Consult Expert
                          </button>
                          <button className="action-btn secondary">
                            <span className="btn-icon">🛒</span>
                            Buy Treatment
                          </button>
                          <button className="action-btn tertiary">
                            <span className="btn-icon">📋</span>
                            Save Report
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="results-sidebar">
                      <div className="sidebar-card">
                        <h4>⚠️ Risk Level</h4>
                        <div className={`risk-indicator ${selectedDisease.risk}`}>
                          <div className="risk-level">{selectedDisease.severity} Risk</div>
                          <div className="risk-description">
                            {selectedDisease.risk === "high" 
                              ? "Immediate action required" 
                              : selectedDisease.risk === "medium" 
                              ? "Monitor closely and treat" 
                              : "Low priority, monitor growth"}
                          </div>
                        </div>
                      </div>

                      <div className="sidebar-card">
                        <h4>⏰ Next Steps</h4>
                        <div className="timeline">
                          <div className="timeline-item">
                            <div className="timeline-marker">1</div>
                            <div className="timeline-content">
                              <strong>Immediate</strong>
                              <span>Apply recommended treatment</span>
                            </div>
                          </div>
                          <div className="timeline-item">
                            <div className="timeline-marker">2</div>
                            <div className="timeline-content">
                              <strong>3-5 days</strong>
                              <span>Monitor improvement</span>
                            </div>
                          </div>
                          <div className="timeline-item">
                            <div className="timeline-marker">3</div>
                            <div className="timeline-content">
                              <strong>1 week</strong>
                              <span>Re-scan if needed</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Camera Modal */}
      {showCamera && (
        <div className="camera-modal-overlay">
          <div className="camera-modal">
            <div className="camera-header">
              <h3>📸 Crop Disease Scanner</h3>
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
                      ✅ Analyze Image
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

export default Cropdisease;