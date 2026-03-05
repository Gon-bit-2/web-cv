import React, { useRef } from "react";
import { useCV } from "../../context/CVContextDefinition";

const ProfilePhotoUpload = () => {
  const { cvData, updatePersonalInfo } = useCV();
  const fileInputRef = useRef(null);

  const handlePhotoUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should be less than 5MB");
      return;
    }

    // Convert to base64
    const reader = new FileReader();
    reader.onloadend = () => {
      updatePersonalInfo("profilePhoto", reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    updatePersonalInfo("profilePhoto", "");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Profile Photo</h3>
      <p style={styles.subtitle}>
        Upload your professional headshot (optional)
      </p>

      <div style={styles.photoSection}>
        {cvData.personalInfo.profilePhoto ? (
          <div style={styles.photoPreview}>
            <img
              src={cvData.personalInfo.profilePhoto}
              alt="Profile"
              style={styles.photo}
            />
            <button
              onClick={handleRemovePhoto}
              style={styles.removeButton}
              title="Remove photo"
            >
              ✕
            </button>
          </div>
        ) : (
          <div style={styles.placeholder}>
            <span style={styles.placeholderIcon}>👤</span>
            <span style={styles.placeholderText}>No photo</span>
          </div>
        )}

        <div style={styles.uploadSection}>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            style={styles.fileInput}
            id="photo-upload"
          />
          <label htmlFor="photo-upload" style={styles.uploadButton}>
            {cvData.personalInfo.profilePhoto ? "Change Photo" : "Upload Photo"}
          </label>
          <p style={styles.hint}>
            Recommended: Square image, 300x300px or larger
            <br />
            Max size: 5MB, Format: JPG, PNG, GIF
          </p>
        </div>
      </div>

      <div style={styles.tips}>
        <strong>💡 Tips for professional photos:</strong>
        <ul style={styles.tipsList}>
          <li>Use a plain background (white, light gray, or blue)</li>
          <li>Dress professionally in business attire</li>
          <li>Face the camera directly with good lighting</li>
          <li>Smile naturally and maintain eye contact</li>
          <li>Ensure image is recent (within 6 months)</li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: {
    marginBottom: "var(--spacing-lg)",
    paddingBottom: "var(--spacing-lg)",
    borderBottom: "1px solid var(--border-color)",
  },
  title: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "5px",
    color: "var(--primary-color)",
  },
  subtitle: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "15px",
  },
  photoSection: {
    display: "flex",
    alignItems: "flex-start",
    gap: "20px",
    marginBottom: "15px",
  },
  photoPreview: {
    position: "relative",
    flexShrink: 0,
  },
  photo: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "3px solid var(--primary-color)",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  removeButton: {
    position: "absolute",
    top: "-5px",
    right: "-5px",
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
  },
  placeholder: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    backgroundColor: "#f0f0f0",
    border: "2px dashed #ccc",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  placeholderIcon: {
    fontSize: "40px",
    marginBottom: "5px",
  },
  placeholderText: {
    fontSize: "12px",
    color: "#999",
  },
  uploadSection: {
    flex: 1,
  },
  fileInput: {
    display: "none",
  },
  uploadButton: {
    display: "inline-block",
    padding: "10px 20px",
    backgroundColor: "var(--primary-color)",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    transition: "background-color 0.3s",
    marginBottom: "10px",
  },
  hint: {
    fontSize: "12px",
    color: "#666",
    lineHeight: "1.5",
  },
  tips: {
    padding: "15px",
    backgroundColor: "#f8f9fa",
    borderRadius: "6px",
    fontSize: "13px",
  },
  tipsList: {
    marginTop: "8px",
    marginBottom: "0",
    paddingLeft: "20px",
    lineHeight: "1.6",
  },
};

export default ProfilePhotoUpload;
