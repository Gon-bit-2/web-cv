import React from "react";
import { useCV } from "../../context/CVContextDefinition";

const ProjectsForm = () => {
  const { cvData, addProject, updateProject, removeProject } = useCV();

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
          Projects
        </h3>
        <button className="btn btn-primary" onClick={addProject}>
          + Add Project
        </button>
      </div>

      <p style={{ fontSize: "14px", color: "#666", marginBottom: "15px" }}>
        Showcase your personal projects, hackathons, or academic work. Great for
        students and entry-level candidates!
      </p>

      {cvData.projects.length === 0 && (
        <p style={{ color: "#999", fontStyle: "italic" }}>
          No projects added yet. Click "+ Add Project" to start.
        </p>
      )}

      {cvData.projects.map((project, index) => (
        <div
          key={project.id}
          style={{
            padding: "var(--spacing-md)",
            border: "1px solid var(--border-color)",
            borderRadius: "8px",
            marginBottom: "var(--spacing-md)",
            backgroundColor: "#fff",
            boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "15px",
              paddingBottom: "10px",
              borderBottom: "1px solid #eee",
            }}
          >
            <strong style={{ color: "var(--primary-color)" }}>
              Project {index + 1}
            </strong>
            <button
              onClick={() => removeProject(project.id)}
              className="btn btn-outline"
              style={{
                padding: "4px 10px",
                fontSize: "12px",
                color: "#e74c3c",
                borderColor: "#e74c3c",
              }}
            >
              Remove
            </button>
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label className="label">Project Name *</label>
            <input
              type="text"
              className="input"
              value={project.name}
              onChange={(e) =>
                updateProject(project.id, "name", e.target.value)
              }
              placeholder="E.g., E-commerce Website, Mobile App"
              style={{ fontWeight: "500" }}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px",
              marginBottom: "15px",
            }}
          >
            <div>
              <label className="label">Role</label>
              <input
                type="text"
                className="input"
                value={project.role || ""}
                onChange={(e) =>
                  updateProject(project.id, "role", e.target.value)
                }
                placeholder="E.g., Frontend Developer, Team Lead"
              />
            </div>
            <div>
              <label className="label">Team Size</label>
              <input
                type="text"
                className="input"
                value={project.teamSize || ""}
                onChange={(e) =>
                  updateProject(project.id, "teamSize", e.target.value)
                }
                placeholder="E.g., 5 members, Solo"
              />
            </div>
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label className="label">Technologies Used</label>
            <input
              type="text"
              className="input"
              value={project.technologies}
              onChange={(e) =>
                updateProject(project.id, "technologies", e.target.value)
              }
              placeholder="E.g., React, Node.js, MongoDB"
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label className="label">Project Link</label>
            <input
              type="url"
              className="input"
              value={project.link}
              onChange={(e) =>
                updateProject(project.id, "link", e.target.value)
              }
              placeholder="https://github.com/..."
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px",
              marginBottom: "15px",
            }}
          >
            <div>
              <label className="label">Start Date</label>
              <input
                type="text"
                className="input"
                value={project.startDate}
                onChange={(e) =>
                  updateProject(project.id, "startDate", e.target.value)
                }
                placeholder="MM/YYYY"
              />
            </div>
            <div>
              <label className="label">End Date</label>
              <input
                type="text"
                className="input"
                value={project.endDate}
                onChange={(e) =>
                  updateProject(project.id, "endDate", e.target.value)
                }
                placeholder="MM/YYYY or Present"
              />
            </div>
          </div>

          <div>
            <label className="label">Description *</label>
            <textarea
              className="input"
              value={project.description}
              onChange={(e) =>
                updateProject(project.id, "description", e.target.value)
              }
              placeholder="• Describe key features specific to your role&#10;• Mention specific challenges overcome&#10;• Quantify impact if possible"
              rows={5}
              style={{ resize: "vertical" }}
            />
          </div>
        </div>
      ))}

      <div
        style={{
          marginTop: "15px",
          padding: "12px",
          backgroundColor: "#e7f3ff",
          borderRadius: "6px",
          fontSize: "13px",
        }}
      >
        <strong>💡 Project Tips:</strong>
        <ul
          style={{
            marginTop: "8px",
            marginBottom: "0",
            paddingLeft: "20px",
            lineHeight: "1.6",
          }}
        >
          <li>
            Include quantifiable results (e.g., "Improved performance by 30%")
          </li>
          <li>Highlight technologies and tools you used</li>
          <li>Add links to GitHub repositories or live demos</li>
          <li>Explain your specific contributions if it was a team project</li>
          <li>Focus on projects relevant to your target role</li>
        </ul>
      </div>
    </div>
  );
};

export default ProjectsForm;
