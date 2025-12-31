import React, { useState } from "react";
import "./createFood.css";
import { useNavigate } from "react-router-dom";

const CreateFood = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    video: null,
    videoPreview: null,
    name: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const videoInputRef = React.useRef(null);

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        video: file,
        videoPreview: URL.createObjectURL(file),
      }));
    }
  };

  const handleUploadClick = () => {
    videoInputRef.current?.click();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.video || !formData.name || !formData.description) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const form = new FormData();
      form.append("video", formData.video);
      form.append("name", formData.name);
      form.append("description", formData.description);

      const response = await fetch("http://localhost:3000/api/food", {
        method: "POST",
        body: form,
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      navigate("/");

      const data = await response.json();
      console.log("Food created:", data);

      // Reset form
      setFormData({
        video: null,
        videoPreview: null,
        name: "",
        description: "",
      });

      alert("Food created successfully!");
    } catch (error) {
      console.error("Error creating food:", error);
      alert("Failed to create food. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-food-container">
      <div className="create-food-form">
        <h1 className="form-title">Create Food Item</h1>

        <form onSubmit={handleSubmit}>
          {/* Video Upload */}
          <div className="form-group">
            <label htmlFor="video" className="form-label">
              Upload Video
            </label>
            <div className="video-upload-wrapper" onClick={handleUploadClick}>
              {formData.videoPreview ? (
                <video
                  src={formData.videoPreview}
                  controls
                  className="video-preview"
                />
              ) : (
                <div className="video-placeholder">
                  <svg
                    className="video-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polygon points="23 7 16 12 23 17 23 7"></polygon>
                    <rect
                      x="1"
                      y="5"
                      width="15"
                      height="14"
                      rx="2"
                      ry="2"
                    ></rect>
                  </svg>
                  <p className="placeholder-text">Click to upload video</p>
                </div>
              )}
              <input
                ref={videoInputRef}
                id="video"
                name="video"
                type="file"
                accept="video/*"
                onChange={handleVideoChange}
                className="video-input"
              />
            </div>
          </div>

          {/* Name Input */}
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Food Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g., Margherita Pizza"
              value={formData.name}
              onChange={handleInputChange}
              className="form-input"
            />
          </div>

          {/* Description Input */}
          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              placeholder="Describe your food item..."
              rows="4"
              value={formData.description}
              onChange={handleInputChange}
              className="form-textarea"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="form-btn submit-btn"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Food Item"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateFood;
