import React from "react";

/**
 * Harvard CV Template
 *
 * Đặc điểm:
 * - Tên in hoa, bold, căn giữa
 * - Job title ngay dưới tên
 * - Contact info trên 1 dòng, cách bởi |
 * - Tiêu đề section IN HOA, bold, border-bottom màu vàng #D4A843
 * - Area of Expertise: 2 cột
 * - Key Achievements: bullet points
 * - Professional Experience: job title bold + company, ngày bên phải
 * - Education: degree bold, ngày bên phải
 * - Additional Information: languages, certifications, awards
 */

const sectionTitleStyle = {
  fontSize: "12pt",
  fontWeight: "bold",
  textTransform: "uppercase",
  margin: "0 0 6px 0",
  borderBottom: "2.5px solid #D4A843",
  paddingBottom: "3px",
  letterSpacing: "0.5px",
  color: "#000",
};

const HarvardTemplate = ({ cvData, sectionVisibility }) => {
  const { personalInfo, experience, education, skills, languages, projects } =
    cvData;

  // Split skills into 2 columns
  const halfSkills = Math.ceil((skills?.length || 0) / 2);
  const leftSkills = skills?.slice(0, halfSkills) || [];
  const rightSkills = skills?.slice(halfSkills) || [];

  // Parse bullet points from description (split by newline)
  const parseBullets = (text) => {
    if (!text) return [];
    return text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
  };

  // Build contact line parts
  const contactParts = [];
  if (personalInfo.address) contactParts.push(personalInfo.address);
  if (personalInfo.email) contactParts.push(personalInfo.email);
  if (personalInfo.website) contactParts.push(personalInfo.website);
  if (personalInfo.phone) contactParts.push(personalInfo.phone);

  return (
    <div
      id="cv-preview"
      style={{
        width: "210mm",
        minHeight: "297mm",
        background: "white",
        padding: "15mm 20mm",
        boxSizing: "border-box",
        color: "#000000",
        fontFamily: "Arial, Helvetica, sans-serif",
        fontSize: "10pt",
        lineHeight: "1.4",
      }}
    >
      {/* ===== HEADER ===== */}
      <header style={{ textAlign: "center", marginBottom: "8px" }}>
        <h1
          style={{
            fontSize: "20pt",
            fontWeight: "bold",
            textTransform: "uppercase",
            margin: "0 0 2px 0",
            letterSpacing: "2px",
            color: "#000",
          }}
        >
          {personalInfo.fullName || "YOUR FULL NAME"}
        </h1>

        {personalInfo.jobTitle && (
          <div
            style={{
              fontSize: "12pt",
              fontWeight: "600",
              margin: "0 0 6px 0",
              color: "#333",
              textTransform: "uppercase",
            }}
          >
            {personalInfo.jobTitle}
          </div>
        )}

        {contactParts.length > 0 && (
          <div
            style={{
              fontSize: "9pt",
              color: "#333",
              lineHeight: "1.3",
            }}
          >
            {contactParts.join(" | ")}
          </div>
        )}
      </header>

      {/* Divider */}
      <hr
        style={{
          border: "none",
          borderTop: "1px solid #ccc",
          margin: "8px 0 12px 0",
        }}
      />

      {/* ===== PROFESSIONAL SUMMARY ===== */}
      {personalInfo.summary && (
        <section style={{ marginBottom: "14px" }}>
          <p
            style={{
              margin: "0",
              textAlign: "justify",
              fontSize: "9.5pt",
              lineHeight: "1.5",
              fontStyle: "italic",
            }}
          >
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* ===== AREA OF EXPERTISE ===== */}
      {skills && skills.length > 0 && (
        <section style={{ marginBottom: "14px" }}>
          <h2 style={sectionTitleStyle}>Area of Expertise</h2>
          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "6px",
            }}
          >
            {/* Left column */}
            <div style={{ flex: 1 }}>
              {leftSkills.map((skill) => (
                <div
                  key={skill.id}
                  style={{
                    marginBottom: "3px",
                    fontSize: "10pt",
                  }}
                >
                  {skill.name}
                </div>
              ))}
            </div>
            {/* Right column */}
            <div style={{ flex: 1 }}>
              {rightSkills.map((skill) => (
                <div
                  key={skill.id}
                  style={{
                    marginBottom: "3px",
                    fontSize: "10pt",
                  }}
                >
                  {skill.name}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== KEY ACHIEVEMENTS ===== */}
      {sectionVisibility?.showProjects !== false &&
        projects &&
        projects.length > 0 && (
          <section style={{ marginBottom: "14px" }}>
            <h2 style={sectionTitleStyle}>Key Achievements</h2>
            <ul
              style={{
                margin: "6px 0 0 0",
                paddingLeft: "18px",
                listStyleType: "disc",
              }}
            >
              {projects.map((project) => (
                <li
                  key={project.id}
                  style={{
                    marginBottom: "5px",
                    fontSize: "10pt",
                    lineHeight: "1.4",
                  }}
                >
                  {project.name && <strong>{project.name}. </strong>}
                  {project.description}
                </li>
              ))}
            </ul>
          </section>
        )}

      {/* ===== PROFESSIONAL EXPERIENCE ===== */}
      {sectionVisibility?.showExperience !== false &&
        experience &&
        experience.length > 0 && (
          <section style={{ marginBottom: "14px" }}>
            <h2 style={sectionTitleStyle}>Professional Experience</h2>
            {experience.map((exp) => (
              <article key={exp.id} style={{ marginBottom: "12px" }}>
                {/* Title + Company line with date on right */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    marginBottom: "2px",
                  }}
                >
                  <div>
                    <strong style={{ fontSize: "10.5pt" }}>
                      {exp.title}
                      {exp.title && exp.company && ", "}
                      {exp.company}
                    </strong>
                  </div>
                  {(exp.startDate || exp.endDate) && (
                    <div
                      style={{
                        fontSize: "10pt",
                        fontWeight: "600",
                        whiteSpace: "nowrap",
                        marginLeft: "10px",
                      }}
                    >
                      {exp.startDate}
                      {exp.startDate && exp.endDate && " - "}
                      {exp.endDate || "Present"}
                    </div>
                  )}
                </div>

                {/* Description as bullet points */}
                {exp.description && (
                  <ul
                    style={{
                      margin: "4px 0 0 0",
                      paddingLeft: "18px",
                      listStyleType: "disc",
                    }}
                  >
                    {parseBullets(exp.description).map((bullet, idx) => (
                      <li
                        key={idx}
                        style={{
                          marginBottom: "3px",
                          fontSize: "10pt",
                          lineHeight: "1.4",
                        }}
                      >
                        {bullet.replace(/^[-•]\s*/, "")}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </section>
        )}

      {/* ===== EDUCATION ===== */}
      {education && education.length > 0 && (
        <section style={{ marginBottom: "14px" }}>
          <h2 style={sectionTitleStyle}>Education</h2>
          {education.map((edu) => (
            <article key={edu.id} style={{ marginBottom: "10px" }}>
              {/* Degree + Date on right */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: "1px",
                }}
              >
                <strong style={{ fontSize: "10.5pt" }}>{edu.degree}</strong>
                {(edu.startDate || edu.endDate) && (
                  <div
                    style={{
                      fontSize: "10pt",
                      fontWeight: "600",
                      whiteSpace: "nowrap",
                      marginLeft: "10px",
                    }}
                  >
                    {edu.startDate}
                    {edu.startDate && edu.endDate && " - "}
                    {edu.endDate}
                  </div>
                )}
              </div>

              {/* School name */}
              {edu.school && (
                <div
                  style={{
                    fontSize: "10pt",
                    color: "#333",
                    marginBottom: "3px",
                  }}
                >
                  {edu.school}
                </div>
              )}

              {/* Description as bullets */}
              {edu.description && (
                <ul
                  style={{
                    margin: "3px 0 0 0",
                    paddingLeft: "18px",
                    listStyleType: "disc",
                  }}
                >
                  {parseBullets(edu.description).map((bullet, idx) => (
                    <li
                      key={idx}
                      style={{
                        marginBottom: "2px",
                        fontSize: "10pt",
                        lineHeight: "1.4",
                      }}
                    >
                      {bullet.replace(/^[-•]\s*/, "")}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>
      )}

      {/* ===== ADDITIONAL INFORMATION ===== */}
      {(languages?.length > 0 ||
        personalInfo.certifications ||
        personalInfo.awards) && (
        <section style={{ marginBottom: "14px" }}>
          <h2 style={sectionTitleStyle}>Additional Information</h2>
          <div style={{ marginTop: "6px" }}>
            {/* Languages */}
            {languages && languages.length > 0 && (
              <div style={{ marginBottom: "4px", fontSize: "10pt" }}>
                <strong>Languages:</strong>{" "}
                {languages.map((lang) => lang.name).join(", ")}
              </div>
            )}

            {/* Certifications */}
            {personalInfo.certifications && (
              <div style={{ marginBottom: "4px", fontSize: "10pt" }}>
                <strong>Certifications:</strong> {personalInfo.certifications}
              </div>
            )}

            {/* Awards/Activities */}
            {personalInfo.awards && (
              <div style={{ marginBottom: "4px", fontSize: "10pt" }}>
                <strong>Awards/Activities:</strong> {personalInfo.awards}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};

export default HarvardTemplate;
