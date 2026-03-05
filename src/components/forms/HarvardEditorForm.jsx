import React from "react";
import { useCV } from "../../context/CVContextDefinition";

/**
 * Form nhập liệu riêng cho mẫu CV Harvard
 *
 * Thứ tự section theo đúng mẫu Harvard:
 * 1. Personal Info (Name, Job Title, Contact line)
 * 2. Professional Summary
 * 3. Area of Expertise (Skills dạng tag)
 * 4. Key Achievements (= Projects)
 * 5. Professional Experience
 * 6. Education
 * 7. Additional Information (Languages, Certifications, Awards)
 */

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: "6px",
  border: "1px solid #ddd",
  fontSize: "14px",
  transition: "border-color 0.2s",
  outline: "none",
};

const labelStyle = {
  display: "block",
  marginBottom: "4px",
  fontSize: "13px",
  fontWeight: "600",
  color: "#555",
};

const sectionHeaderStyle = {
  fontSize: "16px",
  fontWeight: "700",
  color: "#D4A843",
  marginBottom: "12px",
  paddingBottom: "6px",
  borderBottom: "2px solid #D4A843",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const sectionStyle = {
  marginBottom: "28px",
  padding: "20px",
  backgroundColor: "#fafafa",
  borderRadius: "10px",
  border: "1px solid #eee",
};

const cardStyle = {
  border: "1px solid #e5e5e5",
  padding: "16px",
  borderRadius: "8px",
  position: "relative",
  backgroundColor: "#fff",
  marginBottom: "12px",
};

const addBtnStyle = {
  padding: "6px 16px",
  fontSize: "13px",
  fontWeight: "600",
  border: "2px solid #D4A843",
  borderRadius: "6px",
  backgroundColor: "transparent",
  color: "#D4A843",
  cursor: "pointer",
};

const removeBtnStyle = {
  position: "absolute",
  top: "8px",
  right: "8px",
  background: "none",
  border: "none",
  color: "#ef4444",
  fontSize: "1.3em",
  cursor: "pointer",
  lineHeight: 1,
};

const HarvardEditorForm = () => {
  const {
    cvData,
    updatePersonalInfo,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addSkill,
    updateSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
  } = useCV();

  const { personalInfo, experience, education, skills, languages, projects } =
    cvData;

  const handlePersonal = (e) => {
    updatePersonalInfo(e.target.name, e.target.value);
  };

  return (
    <div>
      <h2
        style={{
          paddingBottom: "12px",
          borderBottom: "2px solid #D4A843",
          marginBottom: "24px",
          color: "#333",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        🎓 Harvard CV Editor
      </h2>

      {/* ===== 1. PERSONAL INFORMATION ===== */}
      <div style={sectionStyle}>
        <div style={sectionHeaderStyle}>
          <span>👤 Personal Information</span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
          }}
        >
          <div>
            <label style={labelStyle}>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={personalInfo.fullName}
              onChange={handlePersonal}
              placeholder="ESTELLE DARCY"
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>Job Title</label>
            <input
              type="text"
              name="jobTitle"
              value={personalInfo.jobTitle}
              onChange={handlePersonal}
              placeholder="UX Designer"
              style={inputStyle}
            />
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
            marginTop: "12px",
          }}
        >
          <div>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              name="email"
              value={personalInfo.email}
              onChange={handlePersonal}
              placeholder="hello@reallygreatsite.com"
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>Phone</label>
            <input
              type="text"
              name="phone"
              value={personalInfo.phone}
              onChange={handlePersonal}
              placeholder="+1 234 567 890"
              style={inputStyle}
            />
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px",
            marginTop: "12px",
          }}
        >
          <div>
            <label style={labelStyle}>Address</label>
            <input
              type="text"
              name="address"
              value={personalInfo.address}
              onChange={handlePersonal}
              placeholder="123 Anywhere St., Any City"
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>Website</label>
            <input
              type="text"
              name="website"
              value={personalInfo.website || ""}
              onChange={handlePersonal}
              placeholder="www.reallygreatsite.com"
              style={inputStyle}
            />
          </div>
        </div>
      </div>

      {/* ===== 2. PROFESSIONAL SUMMARY ===== */}
      <div style={sectionStyle}>
        <div style={sectionHeaderStyle}>
          <span>📝 Professional Summary</span>
        </div>
        <textarea
          name="summary"
          value={personalInfo.summary}
          onChange={handlePersonal}
          placeholder="UX Designer with a focus on delivering impactful results, eager to tackle dynamic challenges and apply creativity to craft intuitive user experiences..."
          rows="4"
          style={{
            ...inputStyle,
            resize: "vertical",
            lineHeight: "1.6",
          }}
        />
      </div>

      {/* ===== 3. AREA OF EXPERTISE ===== */}
      <div style={sectionStyle}>
        <div style={sectionHeaderStyle}>
          <span>🎯 Area of Expertise</span>
          <button style={addBtnStyle} onClick={addSkill}>
            + Add Skill
          </button>
        </div>
        <p style={{ fontSize: "13px", color: "#888", marginBottom: "12px" }}>
          Skills will display in 2 columns on the Harvard template.
        </p>

        {skills.length === 0 && (
          <p style={{ color: "#aaa", fontStyle: "italic", fontSize: "13px" }}>
            No skills added yet. Click "+ Add Skill" to start.
          </p>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "8px",
          }}
        >
          {skills.map((skill) => (
            <div
              key={skill.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 12px",
                border: "1px solid #e5e5e5",
                borderRadius: "6px",
                backgroundColor: "#fff",
              }}
            >
              <input
                type="text"
                name="name"
                value={skill.name}
                onChange={(e) => updateSkill(skill.id, "name", e.target.value)}
                placeholder="e.g. Prototyping Tools"
                style={{
                  ...inputStyle,
                  border: "none",
                  padding: "4px",
                  fontSize: "13px",
                }}
              />
              <button
                onClick={() => removeSkill(skill.id)}
                style={{
                  background: "#fee2e2",
                  border: "none",
                  color: "#ef4444",
                  width: "22px",
                  height: "22px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  fontSize: "14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ===== 4. KEY ACHIEVEMENTS ===== */}
      <div style={sectionStyle}>
        <div style={sectionHeaderStyle}>
          <span>🏆 Key Achievements</span>
          <button style={addBtnStyle} onClick={addProject}>
            + Add Achievement
          </button>
        </div>
        <p style={{ fontSize: "13px", color: "#888", marginBottom: "12px" }}>
          Each achievement shows as a bullet point with bold title.
        </p>

        {projects.length === 0 && (
          <p style={{ color: "#aaa", fontStyle: "italic", fontSize: "13px" }}>
            No achievements added yet.
          </p>
        )}

        {projects.map((project, index) => (
          <div key={project.id} style={cardStyle}>
            <button
              onClick={() => removeProject(project.id)}
              style={removeBtnStyle}
              title="Remove"
            >
              ×
            </button>
            <h4
              style={{ marginBottom: "8px", color: "#999", fontSize: "13px" }}
            >
              Achievement #{index + 1}
            </h4>
            <div style={{ display: "grid", gap: "8px" }}>
              <input
                type="text"
                value={project.name}
                onChange={(e) =>
                  updateProject(project.id, "name", e.target.value)
                }
                placeholder="Achievement Title (e.g. Market Expansion)"
                style={inputStyle}
              />
              <textarea
                value={project.description}
                onChange={(e) =>
                  updateProject(project.id, "description", e.target.value)
                }
                placeholder="Identified untapped markets and launched a system to harness the line market, resulting in a revenue increase of $1.2 Million..."
                rows="2"
                style={{ ...inputStyle, resize: "vertical" }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ===== 5. PROFESSIONAL EXPERIENCE ===== */}
      <div style={sectionStyle}>
        <div style={sectionHeaderStyle}>
          <span>💼 Professional Experience</span>
          <button style={addBtnStyle} onClick={addExperience}>
            + Add Job
          </button>
        </div>

        {experience.length === 0 && (
          <p style={{ color: "#aaa", fontStyle: "italic", fontSize: "13px" }}>
            No experience added yet.
          </p>
        )}

        {experience.map((exp, index) => (
          <div key={exp.id} style={cardStyle}>
            <button
              onClick={() => removeExperience(exp.id)}
              style={removeBtnStyle}
              title="Remove"
            >
              ×
            </button>
            <h4
              style={{ marginBottom: "8px", color: "#999", fontSize: "13px" }}
            >
              Job #{index + 1}
            </h4>
            <div style={{ display: "grid", gap: "8px" }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "8px",
                }}
              >
                <input
                  type="text"
                  name="title"
                  value={exp.title}
                  onChange={(e) =>
                    updateExperience(exp.id, "title", e.target.value)
                  }
                  placeholder="Job Title (e.g. System UX Engineer)"
                  style={inputStyle}
                />
                <input
                  type="text"
                  name="company"
                  value={exp.company}
                  onChange={(e) =>
                    updateExperience(exp.id, "company", e.target.value)
                  }
                  placeholder="Company (e.g. XarrowAI Industries)"
                  style={inputStyle}
                />
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <input
                  type="text"
                  name="startDate"
                  value={exp.startDate}
                  onChange={(e) =>
                    updateExperience(exp.id, "startDate", e.target.value)
                  }
                  placeholder="Start (e.g. Jan 2023)"
                  style={{ ...inputStyle, flex: 1 }}
                />
                <input
                  type="text"
                  name="endDate"
                  value={exp.endDate}
                  onChange={(e) =>
                    updateExperience(exp.id, "endDate", e.target.value)
                  }
                  placeholder="End (e.g. Present)"
                  style={{ ...inputStyle, flex: 1 }}
                />
              </div>
              <textarea
                name="description"
                value={exp.description}
                onChange={(e) =>
                  updateExperience(exp.id, "description", e.target.value)
                }
                placeholder="Each line becomes a bullet point:&#10;Led development of an advanced automation system&#10;Streamlined manufacturing processes, reducing costs by 10%"
                rows="4"
                style={{ ...inputStyle, resize: "vertical", lineHeight: "1.6" }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ===== 6. EDUCATION ===== */}
      <div style={sectionStyle}>
        <div style={sectionHeaderStyle}>
          <span>🎓 Education</span>
          <button style={addBtnStyle} onClick={addEducation}>
            + Add Education
          </button>
        </div>

        {education.length === 0 && (
          <p style={{ color: "#aaa", fontStyle: "italic", fontSize: "13px" }}>
            No education added yet.
          </p>
        )}

        {education.map((edu, index) => (
          <div key={edu.id} style={cardStyle}>
            <button
              onClick={() => removeEducation(edu.id)}
              style={removeBtnStyle}
              title="Remove"
            >
              ×
            </button>
            <h4
              style={{ marginBottom: "8px", color: "#999", fontSize: "13px" }}
            >
              Education #{index + 1}
            </h4>
            <div style={{ display: "grid", gap: "8px" }}>
              <input
                type="text"
                name="degree"
                value={edu.degree}
                onChange={(e) =>
                  updateEducation(edu.id, "degree", e.target.value)
                }
                placeholder="Degree (e.g. UX Industrial Basics and General Application)"
                style={inputStyle}
              />
              <input
                type="text"
                name="school"
                value={edu.school}
                onChange={(e) =>
                  updateEducation(edu.id, "school", e.target.value)
                }
                placeholder="School (e.g. University of Engineering UX Cohort)"
                style={inputStyle}
              />
              <div style={{ display: "flex", gap: "8px" }}>
                <input
                  type="text"
                  name="startDate"
                  value={edu.startDate}
                  onChange={(e) =>
                    updateEducation(edu.id, "startDate", e.target.value)
                  }
                  placeholder="Start (e.g. Aug 2016)"
                  style={{ ...inputStyle, flex: 1 }}
                />
                <input
                  type="text"
                  name="endDate"
                  value={edu.endDate}
                  onChange={(e) =>
                    updateEducation(edu.id, "endDate", e.target.value)
                  }
                  placeholder="End (e.g. Oct 2019)"
                  style={{ ...inputStyle, flex: 1 }}
                />
              </div>
              <textarea
                name="description"
                value={edu.description}
                onChange={(e) =>
                  updateEducation(edu.id, "description", e.target.value)
                }
                placeholder="Each line becomes a bullet point:&#10;Major in Automotive Technology&#10;Thesis on 'Technological Advancements within the current Mechatronics Industry'"
                rows="3"
                style={{ ...inputStyle, resize: "vertical", lineHeight: "1.6" }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ===== 7. ADDITIONAL INFORMATION ===== */}
      <div style={sectionStyle}>
        <div style={sectionHeaderStyle}>
          <span>📋 Additional Information</span>
        </div>

        <div style={{ display: "grid", gap: "14px" }}>
          <div>
            <label style={labelStyle}>🌍 Languages</label>
            <p style={{ fontSize: "12px", color: "#999", marginBottom: "6px" }}>
              Add languages in the Languages section of the ATS form or use
              comma-separated format below.
            </p>
            <input
              type="text"
              name="languagesText"
              value={
                languages && languages.length > 0
                  ? languages.map((l) => l.name).join(", ")
                  : ""
              }
              readOnly
              placeholder="Languages will be pulled from Languages section"
              style={{
                ...inputStyle,
                backgroundColor: "#f5f5f5",
                color: "#888",
              }}
            />
          </div>

          <div>
            <label style={labelStyle}>📜 Certifications</label>
            <input
              type="text"
              name="certifications"
              value={personalInfo.certifications || ""}
              onChange={handlePersonal}
              placeholder="Professional Design Engineer (PDE) License, Project Management Tech (PMT)"
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>🏅 Awards / Activities</label>
            <input
              type="text"
              name="awards"
              value={personalInfo.awards || ""}
              onChange={handlePersonal}
              placeholder="Most Innovative Employer of the Year (2023), Overall Best Employee Division Two (2024)"
              style={inputStyle}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HarvardEditorForm;
