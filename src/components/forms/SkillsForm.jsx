import React from "react";
import { useCV } from "../../context/CVContextDefinition";

const SkillsForm = () => {
  const { cvData, addSkill, updateSkill, removeSkill } = useCV();
  const { skills } = cvData;

  const handleChange = (id, e) => {
    const { name, value } = e.target;
    updateSkill(id, name, value);
  };

  return (
    <div
      style={{
        marginBottom: "var(--spacing-lg)",
        paddingBottom: "var(--spacing-lg)",
        borderBottom: "1px solid var(--border-color)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "var(--spacing-md)",
        }}
      >
        <h3
          style={{
            fontSize: "18px",
            fontWeight: "bold",
            color: "var(--primary-color)",
          }}
        >
          Skills
        </h3>
        <button className="btn btn-primary" onClick={addSkill}>
          + Add Skill
        </button>
      </div>

      <p style={{ fontSize: "14px", color: "#666", marginBottom: "15px" }}>
        List your technical skills, tools, and languages.
      </p>

      {skills.length === 0 && (
        <p style={{ color: "#999", fontStyle: "italic" }}>
          No skills added yet. Click "+ Add Skill" to start.
        </p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "10px",
        }}
      >
        {skills.map((skill) => (
          <div
            key={skill.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px",
              border: "1px solid #ddd",
              borderRadius: "6px",
              backgroundColor: "#fff",
              boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
            }}
          >
            <div style={{ flex: 1 }}>
              <input
                type="text"
                name="name"
                value={skill.name}
                onChange={(e) => handleChange(skill.id, e)}
                placeholder="Skill (e.g. JavaScript)"
                style={{
                  width: "100%",
                  padding: "6px",
                  borderRadius: "4px",
                  border: "1px solid #eee",
                  fontSize: "14px",
                }}
              />
              <input
                type="text"
                name="level"
                value={skill.level || ""}
                onChange={(e) => handleChange(skill.id, e)}
                placeholder="Level (Optional)"
                style={{
                  width: "100%",
                  padding: "6px",
                  borderRadius: "4px",
                  border: "1px solid #eee",
                  fontSize: "12px",
                  marginTop: "5px",
                  color: "#666",
                }}
              />
            </div>
            <button
              onClick={() => removeSkill(skill.id)}
              style={{
                background: "#fee2e2",
                border: "none",
                color: "#ef4444",
                width: "24px",
                height: "24px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
              title="Remove Skill"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsForm;
