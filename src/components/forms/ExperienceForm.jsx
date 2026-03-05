import React from "react";
import { useCV } from "../../context/CVContextDefinition";

const ExperienceForm = () => {
  const { cvData, addExperience, updateExperience, removeExperience } = useCV();
  const { experience } = cvData;

  const handleChange = (id, e) => {
    const { name, value } = e.target;
    updateExperience(id, name, value);
  };

  return (
    <section style={{ marginTop: "var(--spacing-xl)" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "var(--spacing-md)",
        }}
      >
        <h3 style={{ color: "var(--secondary-color)" }}>Work Experience</h3>
        <button className="btn btn-outline" onClick={addExperience}>
          + Add Job
        </button>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-lg)",
        }}
      >
        {experience.map((exp, index) => (
          <div
            key={exp.id}
            style={{
              border: "1px solid var(--border-color)",
              padding: "var(--spacing-md)",
              borderRadius: "var(--radius-md)",
              position: "relative",
            }}
          >
            <button
              onClick={() => removeExperience(exp.id)}
              style={{
                position: "absolute",
                top: "8px",
                right: "8px",
                background: "none",
                border: "none",
                color: "#ef4444",
                fontSize: "1.2em",
              }}
              title="Remove"
            >
              &times;
            </button>

            <h4
              style={{
                marginBottom: "var(--spacing-sm)",
                color: "var(--text-secondary)",
              }}
            >
              Job #{index + 1}
            </h4>

            <div style={{ display: "grid", gap: "var(--spacing-sm)" }}>
              <input
                type="text"
                name="title"
                value={exp.title}
                onChange={(e) => handleChange(exp.id, e)}
                placeholder="Job Title"
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "4px",
                  border: "1px solid var(--border-color)",
                }}
              />
              <input
                type="text"
                name="company"
                value={exp.company}
                onChange={(e) => handleChange(exp.id, e)}
                placeholder="Company Name"
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "4px",
                  border: "1px solid var(--border-color)",
                }}
              />

              <div style={{ display: "flex", gap: "var(--spacing-sm)" }}>
                <input
                  type="text"
                  name="startDate"
                  value={exp.startDate}
                  onChange={(e) => handleChange(exp.id, e)}
                  placeholder="Start Date (e.g., 01/2020)"
                  style={{
                    flex: 1,
                    padding: "8px",
                    borderRadius: "4px",
                    border: "1px solid var(--border-color)",
                  }}
                />
                <input
                  type="text"
                  name="endDate"
                  value={exp.endDate}
                  onChange={(e) => handleChange(exp.id, e)}
                  placeholder="End Date (e.g., Present)"
                  style={{
                    flex: 1,
                    padding: "8px",
                    borderRadius: "4px",
                    border: "1px solid var(--border-color)",
                  }}
                />
              </div>

              <textarea
                name="description"
                value={exp.description}
                onChange={(e) => handleChange(exp.id, e)}
                placeholder="Job Description / Achievements..."
                rows="3"
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "4px",
                  border: "1px solid var(--border-color)",
                  resize: "vertical",
                }}
              />
            </div>
          </div>
        ))}

        {experience.length === 0 && (
          <p style={{ color: "var(--text-secondary)", fontStyle: "italic" }}>
            No experience added yet.
          </p>
        )}
      </div>
    </section>
  );
};

export default ExperienceForm;
