import React from "react";

/**
 * ATS-Compliant CV Template
 *
 * ATS Best Practices:
 * - Semantic HTML structure (header, section, article)
 * - No tables, columns, or complex layouts
 * - Standard fonts (Arial, Calibri, Georgia, Times New Roman)
 * - Clear section headings
 * - Simple bullet points
 * - No images, icons, or graphics in text areas
 * - Standard date formats
 * - Keywords naturally integrated
 */

const ATSTemplate = ({ cvData, sectionVisibility }) => {
  const { personalInfo, experience, education, skills, languages, projects } =
    cvData;

  return (
    <div
      id="cv-preview"
      style={{
        width: "210mm",
        minHeight: "297mm",
        background: "white",
        padding: "20mm",
        boxSizing: "border-box",
        color: "#000000",
        fontFamily: "Arial, sans-serif",
        fontSize: "11pt",
        lineHeight: "1.5",
      }}
    >
      {/* Header Section - Contact Information */}
      <header style={{ marginBottom: "20px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "20px" }}>
          {/* Profile Photo */}
          {personalInfo.profilePhoto && (
            <div style={{ flexShrink: 0 }}>
              <img
                src={personalInfo.profilePhoto}
                alt={personalInfo.fullName || "Profile"}
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "3px solid #000",
                }}
              />
            </div>
          )}

          {/* Contact Information */}
          <div
            style={{
              flex: 1,
              textAlign: personalInfo.profilePhoto ? "left" : "center",
            }}
          >
            <h1
              style={{
                fontSize: "18pt",
                fontWeight: "bold",
                textTransform: "uppercase",
                margin: "0 0 8px 0",
                letterSpacing: "1px",
              }}
            >
              {personalInfo.fullName || "YOUR FULL NAME"}
            </h1>

            {personalInfo.jobTitle && (
              <div
                style={{
                  fontSize: "12pt",
                  fontWeight: "600",
                  margin: "0 0 8px 0",
                }}
              >
                {personalInfo.jobTitle}
              </div>
            )}

            <div style={{ fontSize: "10pt", lineHeight: "1.4" }}>
              {personalInfo.email && <div>{personalInfo.email}</div>}
              {personalInfo.phone && <div>{personalInfo.phone}</div>}
              {personalInfo.address && <div>{personalInfo.address}</div>}
            </div>
          </div>
        </div>
      </header>

      {/* Professional Summary */}
      {personalInfo.summary && (
        <section style={{ marginBottom: "18px" }}>
          <h2
            style={{
              fontSize: "13pt",
              fontWeight: "bold",
              textTransform: "uppercase",
              margin: "0 0 8px 0",
              borderBottom: "2px solid #000",
              paddingBottom: "4px",
            }}
          >
            Professional Summary
          </h2>
          <p style={{ margin: "0", textAlign: "justify" }}>
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Skills Section */}
      {skills && skills.length > 0 && (
        <section style={{ marginBottom: "18px" }}>
          <h2
            style={{
              fontSize: "13pt",
              fontWeight: "bold",
              textTransform: "uppercase",
              margin: "0 0 8px 0",
              borderBottom: "2px solid #000",
              paddingBottom: "4px",
            }}
          >
            Skills
          </h2>
          <div style={{ margin: "0" }}>
            {skills.map((skill) => (
              <div key={skill.id} style={{ marginBottom: "4px" }}>
                <strong>{skill.name}</strong>
                {skill.level && <span> - {skill.level}</span>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Professional Experience */}
      {sectionVisibility?.showExperience !== false &&
        experience &&
        experience.length > 0 && (
          <section style={{ marginBottom: "18px" }}>
            <h2
              style={{
                fontSize: "13pt",
                fontWeight: "bold",
                textTransform: "uppercase",
                margin: "0 0 8px 0",
                borderBottom: "2px solid #000",
                paddingBottom: "4px",
              }}
            >
              Professional Experience
            </h2>
            {experience.map((exp) => (
              <article key={exp.id} style={{ marginBottom: "14px" }}>
                <div style={{ marginBottom: "4px" }}>
                  <strong style={{ fontSize: "12pt" }}>{exp.title}</strong>
                </div>
                <div style={{ marginBottom: "4px" }}>
                  <span style={{ fontWeight: "600" }}>{exp.company}</span>
                  {(exp.startDate || exp.endDate) && (
                    <span>
                      {" | "}
                      {exp.startDate} - {exp.endDate || "Present"}
                    </span>
                  )}
                </div>
                {exp.description && (
                  <div
                    style={{
                      whiteSpace: "pre-line",
                      marginTop: "6px",
                      textAlign: "justify",
                    }}
                  >
                    {exp.description}
                  </div>
                )}
              </article>
            ))}
          </section>
        )}

      {/* Projects Section */}
      {sectionVisibility?.showProjects !== false &&
        projects &&
        projects.length > 0 && (
          <section style={{ marginBottom: "18px" }}>
            <h2
              style={{
                fontSize: "13pt",
                fontWeight: "bold",
                textTransform: "uppercase",
                margin: "0 0 8px 0",
                borderBottom: "2px solid #000",
                paddingBottom: "4px",
              }}
            >
              Projects
            </h2>
            {projects.map((project) => (
              <article key={project.id} style={{ marginBottom: "14px" }}>
                <div style={{ marginBottom: "4px" }}>
                  <strong style={{ fontSize: "12pt" }}>{project.name}</strong>
                </div>
                {(project.startDate || project.endDate) && (
                  <div
                    style={{
                      marginBottom: "4px",
                      fontSize: "10pt",
                      fontStyle: "italic",
                    }}
                  >
                    {project.startDate} - {project.endDate || "Present"}
                  </div>
                )}
                {(project.role || project.teamSize) && (
                  <div
                    style={{
                      marginBottom: "4px",
                      fontSize: "10pt",
                      fontStyle: "italic",
                    }}
                  >
                    {project.role && <span>Role: {project.role}</span>}
                    {project.role && project.teamSize && <span> | </span>}
                    {project.teamSize && (
                      <span>Team Size: {project.teamSize}</span>
                    )}
                  </div>
                )}
                {project.technologies && (
                  <div style={{ marginBottom: "4px", fontSize: "10pt" }}>
                    <strong>Technologies:</strong> {project.technologies}
                  </div>
                )}
                {project.description && (
                  <div
                    style={{
                      whiteSpace: "pre-line",
                      marginTop: "6px",
                      textAlign: "justify",
                    }}
                  >
                    {project.description}
                  </div>
                )}
                {project.link && (
                  <div style={{ marginTop: "4px", fontSize: "10pt" }}>
                    <strong>Link:</strong> {project.link}
                  </div>
                )}
              </article>
            ))}
          </section>
        )}

      {/* Education */}
      {education && education.length > 0 && (
        <section style={{ marginBottom: "18px" }}>
          <h2
            style={{
              fontSize: "13pt",
              fontWeight: "bold",
              textTransform: "uppercase",
              margin: "0 0 8px 0",
              borderBottom: "2px solid #000",
              paddingBottom: "4px",
            }}
          >
            Education
          </h2>
          {education.map((edu) => (
            <article key={edu.id} style={{ marginBottom: "14px" }}>
              <div style={{ marginBottom: "4px" }}>
                <strong style={{ fontSize: "12pt" }}>{edu.degree}</strong>
              </div>
              <div style={{ marginBottom: "4px" }}>
                <span style={{ fontWeight: "600" }}>{edu.school}</span>
                {(edu.startDate || edu.endDate) && (
                  <span>
                    {" | "}
                    {edu.startDate} - {edu.endDate || "Present"}
                  </span>
                )}
              </div>
              {edu.description && (
                <div
                  style={{
                    whiteSpace: "pre-line",
                    marginTop: "6px",
                    textAlign: "justify",
                  }}
                >
                  {edu.description}
                </div>
              )}
            </article>
          ))}
        </section>
      )}

      {/* Languages */}
      {languages && languages.length > 0 && (
        <section style={{ marginBottom: "18px" }}>
          <h2
            style={{
              fontSize: "13pt",
              fontWeight: "bold",
              textTransform: "uppercase",
              margin: "0 0 8px 0",
              borderBottom: "2px solid #000",
              paddingBottom: "4px",
            }}
          >
            Languages
          </h2>
          <div style={{ margin: "0" }}>
            {languages.map((lang) => (
              <div key={lang.id} style={{ marginBottom: "4px" }}>
                <strong>{lang.name}</strong>
                {lang.level && <span> - {lang.level}</span>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ATSTemplate;
