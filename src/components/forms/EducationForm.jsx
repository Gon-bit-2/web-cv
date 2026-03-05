import React from "react";
import { useCV } from "../../context/CVContextDefinition";

const EducationForm = () => {
  const { cvData, addEducation, updateEducation, removeEducation } = useCV();
  const { education } = cvData;

  const handleChange = (id, e) => {
    const { name, value } = e.target;
    updateEducation(id, name, value);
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
        <h3 style={{ color: "var(--secondary-color)" }}>Education</h3>
        <button className="btn btn-outline" onClick={addEducation}>
          + Add Education
        </button>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-lg)",
        }}
      >
        {education.map((edu, index) => (
          <div
            key={edu.id}
            style={{
              border: "1px solid var(--border-color)",
              padding: "var(--spacing-md)",
              borderRadius: "var(--radius-md)",
              position: "relative",
            }}
          >
            <button
              onClick={() => removeEducation(edu.id)}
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
              Education #{index + 1}
            </h4>

            <div style={{ display: "grid", gap: "var(--spacing-sm)" }}>
              <input
                type="text"
                name="school"
                value={edu.school}
                onChange={(e) => handleChange(edu.id, e)}
                placeholder="School/University Name"
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "4px",
                  border: "1px solid var(--border-color)",
                }}
              />
              <input
                type="text"
                name="degree"
                value={edu.degree}
                onChange={(e) => handleChange(edu.id, e)}
                placeholder="Degree / Major"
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
                  value={edu.startDate}
                  onChange={(e) => handleChange(edu.id, e)}
                  placeholder="Start Date"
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
                  value={edu.endDate}
                  onChange={(e) => handleChange(edu.id, e)}
                  placeholder="End Date"
                  style={{
                    flex: 1,
                    padding: "8px",
                    borderRadius: "4px",
                    border: "1px solid var(--border-color)",
                  }}
                />
              </div>
            </div>
          </div>
        ))}

        {education.length === 0 && (
          <p style={{ color: "var(--text-secondary)", fontStyle: "italic" }}>
            No education added yet.
          </p>
        )}
      </div>
    </section>
  );
};

export default EducationForm;
