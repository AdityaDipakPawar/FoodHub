import React, { useState, useEffect } from "react";
import "../../styles/Home.css";
import { Link, useNavigate } from "react-router-dom";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/food", {
        credentials: "include",
      });
      const json = await response.json();
      console.log(json);
      setVideos(json.foodItems);
    } catch (error) {
      console.error("Error fetching videos:", error);
    }
  };

  const handleLike = async (foodId) => {
    try {
      const response = await fetch("http://localhost:3000/api/food/like", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ foodId }),
        credentials: "include",
      });

      if (response.ok) {
        // Refresh data to show updated like count
        fetchData();
      }
    } catch (error) {
      console.error("Error liking food:", error);
    }
  };

  const handleSave = async (foodId) => {
    try {
      const response = await fetch("http://localhost:3000/api/food/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ foodId }),
        credentials: "include",
      });

      if (response.ok) {
        // Refresh data to show updated like count
        fetchData();
      }
    } catch (error) {
      console.error("Error saving food:", error);
    }
  };

  return (
    <div className="reels-container">
      {videos.map((video) => (
        <div key={video._id} className="video-item">
          <video
            className="video-player"
            src={video.video}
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
              onClick={() => handleLike(video._id)}
            >
              <svg
                className="action-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              <span className="action-count">{video.likeCount || 0}</span>
            </button>

            <button
              className="action-btn"
              onClick={() => handleSave(video._id)}
            >
              <svg
                className="action-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
              </svg>
              <span className="action-count">{video.saveCount || 0}</span>
            </button>

            <button className="action-btn">
              <svg
                className="action-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
              <span className="action-count">{video.commentCount || 0}</span>
            </button>
          </div>

          {/* Bottom Overlay */}
          <div className="video-overlay">
            <div className="video-info">
              <p className="video-description">{video.description}</p>
              <Link to={"/food-partner/" + video.foodPartner}>
                <button className="visit-store-btn">Visit Store</button>
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <button className="nav-btn active" onClick={() => navigate("/")}>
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

        <button className="nav-btn" onClick={() => navigate("/saved")}>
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

export default Home;
