import React from "react";
import { useCV } from "../../context/CVContextDefinition";

const SectionToggle = () => {
  const { sectionVisibility, toggleSectionVisibility, cvData } = useCV();

  return (
    <div
      style={{
        marginBottom: "var(--spacing-lg)",
        paddingBottom: "var(--spacing-lg)",
        borderBottom: "1px solid var(--border-color)",
      }}
    >
      <h3
        style={{
          fontSize: "18px",
          fontWeight: "bold",
          color: "var(--primary-color)",
          marginBottom: "10px",
        }}
      >
        CV Sections
      </h3>
      <p style={{ fontSize: "14px", color: "#666", marginBottom: "15px" }}>
        Toggle sections based on your experience level. Ideal for students,
        interns, or career changers.
      </p>

      <div style={styles.toggleContainer}>
        <div style={styles.toggleItem}>
          <div style={styles.toggleInfo}>
            <div style={styles.toggleTitle}>
              💼 Work Experience
              {cvData.experience.length > 0 && (
                <span style={styles.badge}>{cvData.experience.length}</span>
              )}
            </div>
            <div style={styles.toggleDescription}>
              Show professional work history and job positions
            </div>
          </div>
          <label style={styles.switch}>
            <input
              type="checkbox"
              checked={sectionVisibility.showExperience}
              onChange={() => toggleSectionVisibility("showExperience")}
              style={styles.checkbox}
            />
            <span style={styles.slider}></span>
          </label>
        </div>

        <div style={styles.toggleItem}>
          <div style={styles.toggleInfo}>
            <div style={styles.toggleTitle}>
              🚀 Projects
              {cvData.projects.length > 0 && (
                <span style={styles.badge}>{cvData.projects.length}</span>
              )}
            </div>
            <div style={styles.toggleDescription}>
              Display personal projects, hackathons, or academic work
            </div>
          </div>
          <label style={styles.switch}>
            <input
              type="checkbox"
              checked={sectionVisibility.showProjects}
              onChange={() => toggleSectionVisibility("showProjects")}
              style={styles.checkbox}
            />
            <span style={styles.slider}></span>
          </label>
        </div>
      </div>

      <div style={styles.recommendations}>
        <strong>📋 Recommendations:</strong>
        <ul style={styles.recommendationsList}>
          <li>
            <strong>Students/Interns:</strong> Show Projects, hide Experience if
            you don't have work history
          </li>
          <li>
            <strong>Career Changers:</strong> Show Projects to demonstrate new
            skills
          </li>
          <li>
            <strong>Experienced Professionals:</strong> Show both Experience and
            Projects
          </li>
          <li>
            <strong>Entry-Level:</strong> Projects can substitute for limited
            work experience
          </li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  toggleContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginBottom: "15px",
  },
  toggleItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px",
    backgroundColor: "#f9f9f9",
    borderRadius: "8px",
    border: "1px solid var(--border-color)",
  },
  toggleInfo: {
    flex: 1,
  },
  toggleTitle: {
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "5px",
    color: "#333",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  badge: {
    backgroundColor: "var(--primary-color)",
    color: "white",
    fontSize: "12px",
    padding: "2px 8px",
    borderRadius: "12px",
    fontWeight: "bold",
  },
  toggleDescription: {
    fontSize: "13px",
    color: "#666",
  },
  switch: {
    position: "relative",
    display: "inline-block",
    width: "50px",
    height: "26px",
    flexShrink: 0,
  },
  checkbox: {
    opacity: 0,
    width: 0,
    height: 0,
  },
  slider: {
    position: "absolute",
    cursor: "pointer",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#ccc",
    transition: "0.4s",
    borderRadius: "26px",
    "&::before": {
      position: "absolute",
      content: '""',
      height: "20px",
      width: "20px",
      left: "3px",
      bottom: "3px",
      backgroundColor: "white",
      transition: "0.4s",
      borderRadius: "50%",
    },
  },
  recommendations: {
    padding: "15px",
    backgroundColor: "#fff3cd",
    borderRadius: "6px",
    fontSize: "13px",
  },
  recommendationsList: {
    marginTop: "10px",
    marginBottom: "0",
    paddingLeft: "20px",
    lineHeight: "1.8",
  },
};

export default SectionToggle;
