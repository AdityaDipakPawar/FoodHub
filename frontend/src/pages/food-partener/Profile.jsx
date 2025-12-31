import { useParams } from "react-router-dom";
import React, { useState, useEffect } from "react";
import "../../styles/Profile.css";
import axios from "axios";

const Profile = () => {
  const [partner] = useState({
    businessName: "Mario's Pizzeria",
    address: "123 Main Street, Downtown",
    totalMeals: 43,
    customerServe: "15K",
    profileImage: "https://via.placeholder.com/150",
    videos: [
      { id: 1, thumbnail: "https://via.placeholder.com/200" },
      { id: 2, thumbnail: "https://via.placeholder.com/200" },
      { id: 3, thumbnail: "https://via.placeholder.com/200" },
      { id: 4, thumbnail: "https://via.placeholder.com/200" },
      { id: 5, thumbnail: "https://via.placeholder.com/200" },
      { id: 6, thumbnail: "https://via.placeholder.com/200" },
      { id: 7, thumbnail: "https://via.placeholder.com/200" },
      { id: 8, thumbnail: "https://via.placeholder.com/200" },
      { id: 9, thumbnail: "https://via.placeholder.com/200" },
    ],
  });

  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/food-partner/${id}`, {
        withCredentials: true,
      })
      .then((response) => {
        console.log(response);
        setProfile(response.data.foodPartner);
        setVideos(response.data.foodPartner.foodItems)
      });
      console.log(profile);
  }, [id]);

  return (
    <div className="profile-container">
      {/* Header Section */}
      <div className="profile-header">
        <div className="profile-left">
          <img
            src={"https://images.unsplash.com/photo-1766310549540-2de9da114f2b?q=80&w=1159&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
            alt="Profile"
            className="profile-image"
          />
        </div>

        <div className="profile-right">
          <div className="info-box">
            <span className="info-label">Business Name</span>
            <span className="info-value">{profile?.name}</span>
          </div>
          <div className="info-box">
            <span className="info-label">Address</span>
            <span className="info-value">{partner.address}</span>
          </div>

          <div className="stats-section">
            <div className="stat">
              <span className="stat-label">Total Meals</span>
              <span className="stat-value">{profile?.foodItems.length}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Customer Serve</span>
              <span className="stat-value">{partner.customerServe}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Videos Grid Section */}
      <div className="videos-section">
        <div className="videos-grid">
          {videos.map((video) => (
            <div key={video._id} className="video-card">
              <video
                src={video.video}
                alt={`Video ${video._id}`}
                className="video-thumbnail"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
