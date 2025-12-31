import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/Home.css";

const Saved = () => {
  const [savedVideos, setSavedVideos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSavedVideos();
  }, []);

  console.log(savedVideos);

  const fetchSavedVideos = async () => {
    try {
      // TODO: Create backend endpoint /api/saved or /api/user/saved
      // For now, showing empty state until backend is ready
      const response = await fetch("http://localhost:3000/api/food/saved", {
        credentials: "include",
      });

      if (!response.ok) {
        console.log("Saved endpoint not implemented yet - showing empty state");
        setSavedVideos([]);
        return;
      }

      const json = await response.json();
      console.log(json.savedFoodItems);

      setSavedVideos(json?.savedFoodItems);
      
    } catch (error) {
      console.log("Saved endpoint not available yet:", error.message);
      setSavedVideos([]);
    }
  };

  const handleUnsave = async (foodId) => {
    try {
      const response = await fetch("http://localhost:3000/api/food/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ foodId }),
        credentials: "include",
      });

      if (response.ok) {
        fetchSavedVideos();
      }
    } catch (error) {
      console.error("Error unsaving food:", error);
    }
  };

  return (
    <div className="reels-container">
      {savedVideos.length === 0 ? (
        <div className="empty-state">
          <svg
            className="empty-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
          </svg>
          <h2 className="empty-title">No Saved Items</h2>
          <p className="empty-description">
            Save your favorite food videos to watch them later
          </p>
          <button className="empty-btn" onClick={() => navigate("/")}>
            Browse Food
          </button>
        </div>
      ) : (
        savedVideos.map((video) => (
          <div key={video._id} className="video-item">
            <video
              className="video-player"
              src={video?.food?.video}
              loop
              muted
              playsInline
              autoPlay
              preload="metadata"
              onClick={(e) => {
                if (e.currentTarget.paused) {
                  e.currentTarget.play();
                } else {
                  e.currentTarget.pause();
                }
              }}
            />

            {/* Right Side Actions */}
            <div className="video-actions">
              <button
                className="action-btn"
                onClick={() => handleUnsave(video._id)}
              >
                <svg
                  className="action-icon filled"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
                <span className="action-count">Saved</span>
              </button>
            </div>

            {/* Bottom Overlay */}
            <div className="video-overlay">
              <div className="video-info">
                <p className="video-description">{video?.food?.description}</p>
                <Link to={"/food-partner/" + video?.food?.foodPartner}>
                  <button className="visit-store-btn">Visit Store</button>
                </Link>
              </div>
            </div>
          </div>
        ))
      )}

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <button className="nav-btn" onClick={() => navigate("/")}>
          <svg
            className="nav-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          <span className="nav-label">Home</span>
        </button>

        <button className="nav-btn active" onClick={() => navigate("/saved")}>
          <svg
            className="nav-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
          </svg>
          <span className="nav-label">Saved</span>
        </button>
      </div>
    </div>
  );
};

export default Saved;
