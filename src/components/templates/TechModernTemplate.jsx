import React from "react";

/**
 * TechModern CV Template
 *
 * Template CV dành cho Developer/Engineer, lấy cảm hứng từ mẫu CV kỹ thuật chuyên nghiệp.
 *
 * Đặc điểm thiết kế:
 * - Layout đơn cột, tối giản, tập trung vào nội dung
 * - Professional Summary với Core Strengths in đậm
 * - Section heading IN HOA, bold, border-bottom đen dày
 * - Projects hiển thị: tên dự án em-dash mô tả, tech stack inline, ngày bên phải, "Code" link
 * - Bullet points với key term in đậm (pattern: "Key Term:" nội dung)
 * - Technical Skills dạng bảng 2 cột (category | values)
 * - Education & Experience: title bold bên trái, ngày bên phải
 * - Font Georgia cho heading, Arial cho body - classic academic feel
 */

/* ===== Style Constants ===== */

/** Style chung cho tiêu đề các section - IN HOA, bold, có border-bottom đen */
const sectionHeadingStyle = {
  fontSize: "13pt",
  fontWeight: "bold",
  textTransform: "uppercase",
  margin: "0 0 8px 0",
  borderBottom: "2.5px solid #000",
  paddingBottom: "4px",
  letterSpacing: "0.8px",
  color: "#000",
  fontFamily: "'Georgia', 'Times New Roman', serif",
};

/** Style cho hàng flex: tiêu đề bên trái, ngày tháng bên phải */
const flexRowStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "baseline",
  marginBottom: "2px",
};

/** Style cho ngày tháng - bên phải, không xuống dòng */
const dateStyle = {
  fontSize: "10pt",
  fontWeight: "400",
  whiteSpace: "nowrap",
  marginLeft: "12px",
  color: "#333",
};

/** Style cho "Code" link - màu xanh nhạt, giống trong ảnh mẫu */
const codeLinkStyle = {
  color: "#2563eb",
  textDecoration: "none",
  fontWeight: "400",
  fontSize: "10pt",
  marginLeft: "6px",
};

/**
 * Phân tích description text thành danh sách bullet points.
 * Hỗ trợ tách theo dấu xuống dòng, loại bỏ prefix bullet (-, •, *)
 *
 * @param {string} text - Nội dung mô tả cần phân tích
 * @returns {string[]} Mảng các bullet point đã được trim
 */
const parseBullets = (text) => {
  if (!text) return [];
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
};

/**
 * Render một bullet point với key term in đậm.
 * Nếu dòng có pattern "Key Term:" thì tách phần key term ra và in đậm.
 * Ví dụ: "Cross-Cultural Communication: Led 300+ city tours..."
 *        -> <strong>Cross-Cultural Communication:</strong> Led 300+ city tours...
 *
 * @param {string} bullet - Nội dung một bullet point
 * @returns {JSX.Element} Bullet đã được format
 */
const renderBullet = (bullet) => {
  // Loại bỏ prefix bullet nếu có (-, •, *)
  const cleaned = bullet.replace(/^[-•*]\s*/, "");

  // Tìm pattern "Key Term:" ở đầu dòng
  const colonIndex = cleaned.indexOf(":");
  if (colonIndex > 0 && colonIndex < 60) {
    const keyTerm = cleaned.substring(0, colonIndex + 1);
    const rest = cleaned.substring(colonIndex + 1);
    return (
      <span>
        <strong>{keyTerm}</strong>
        {rest}
      </span>
    );
  }
  return <span>{cleaned}</span>;
};

/**
 * TechModern CV Template Component
 * Template CV chuyên nghiệp cho Developer với layout tối giản, tập trung kỹ thuật.
 *
 * @param {Object} props
 * @param {Object} props.cvData - Dữ liệu CV từ CVContext
 * @param {Object} props.sectionVisibility - Cấu hình hiển thị/ẩn các section
 */
const TechModernTemplate = ({ cvData, sectionVisibility }) => {
  const { personalInfo, experience, education, skills, languages, projects } =
    cvData;

  return (
    <div
      id="cv-preview"
      style={{
        width: "210mm",
        minHeight: "297mm",
        background: "white",
        padding: "18mm 20mm",
        boxSizing: "border-box",
        color: "#000000",
        fontFamily: "'Arial', 'Helvetica Neue', sans-serif",
        fontSize: "10.5pt",
        lineHeight: "1.45",
      }}
    >
      {/* ===== HEADER - Căn giữa, thanh accent, không avatar ===== */}
      <header
        style={{
          textAlign: "center",
          marginBottom: "14px",
          paddingBottom: "14px",
          borderBottom: "1px solid #e0e0e0",
        }}
      >
        {/* Tên hiển thị căn giữa, uppercase */}
        <h1
          style={{
            fontSize: "22pt",
            fontWeight: "bold",
            textTransform: "uppercase",
            margin: "0 0 0 0",
            letterSpacing: "2px",
            color: "#000",
            fontFamily: "'Georgia', 'Times New Roman', serif",
            textAlign: "center",
          }}
        >
          {personalInfo.fullName || "YOUR FULL NAME"}
        </h1>

        {/* Thanh accent color bên dưới tên - giống ảnh mẫu */}
        <div
          style={{
            width: "80px",
            height: "6px",
            backgroundColor: "#4ecdc4",
            margin: "8px auto 10px auto",
            borderRadius: "3px",
          }}
        />

        {/* Job Title / Role - uppercase, bold, căn giữa */}
        {personalInfo.jobTitle && (
          <div
            style={{
              fontSize: "12pt",
              fontWeight: "700",
              textTransform: "uppercase",
              letterSpacing: "2px",
              color: "#222",
              marginBottom: "10px",
            }}
          >
            {personalInfo.jobTitle}
          </div>
        )}

        {/* Contact info: icons + text trên 1 dòng, căn giữa */}
        {(personalInfo.phone ||
          personalInfo.email ||
          personalInfo.address) && (
          <div
            style={{
              fontSize: "9.5pt",
              color: "#555",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "18px",
              flexWrap: "wrap",
            }}
          >
            {/* Số điện thoại với icon */}
            {personalInfo.phone && (
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <span style={{ fontSize: "10pt" }}>✆</span>
                {personalInfo.phone}
              </span>
            )}
            {/* Email với icon */}
            {personalInfo.email && (
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <span style={{ fontSize: "9pt" }}>✉</span>
                {personalInfo.email}
              </span>
            )}
            {/* Địa chỉ với icon */}
            {personalInfo.address && (
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <span style={{ fontSize: "10pt" }}>⚲</span>
                {personalInfo.address}
              </span>
            )}
          </div>
        )}
      </header>

      {/* ===== PROFESSIONAL SUMMARY ===== */}
      {personalInfo.summary && (
        <section style={{ marginBottom: "16px", marginTop: "14px" }}>
          <h2 style={sectionHeadingStyle}>Professional Summary</h2>
          <div
            style={{
              margin: "0",
              textAlign: "justify",
              fontSize: "10pt",
              lineHeight: "1.5",
            }}
          >
            {/* Render summary - hỗ trợ "Core Strengths:" in đậm */}
            {personalInfo.summary.split("\n").map((paragraph, idx) => {
              // Tìm pattern "Core Strengths:" để in đậm
              const coreMatch = paragraph.match(
                /^(Core Strengths:|Key Skills:|Highlights:)\s*/i
              );
              if (coreMatch) {
                return (
                  <p key={idx} style={{ margin: "6px 0 0 0" }}>
                    <strong>{coreMatch[1]}</strong>{" "}
                    {paragraph.substring(coreMatch[0].length)}
                  </p>
                );
              }
              return (
                <p key={idx} style={{ margin: idx === 0 ? "0" : "6px 0 0 0" }}>
                  {paragraph}
                </p>
              );
            })}
          </div>
        </section>
      )}

      {/* ===== EDUCATION ===== */}
      {education && education.length > 0 && (
        <section style={{ marginBottom: "16px" }}>
          <h2 style={sectionHeadingStyle}>Education</h2>
          {education.map((edu) => (
            <article key={edu.id} style={{ marginBottom: "10px" }}>
              {/* Degree + Date bên phải */}
              <div style={flexRowStyle}>
                <div>
                  <strong style={{ fontSize: "11pt" }}>{edu.degree}</strong>
                </div>
                {(edu.startDate || edu.endDate) && (
                  <div style={dateStyle}>
                    {edu.startDate}
                    {edu.startDate && edu.endDate && " – "}
                    {edu.endDate}
                  </div>
                )}
              </div>

              {/* Tên trường - italic */}
              {edu.school && (
                <div
                  style={{
                    fontSize: "10pt",
                    fontStyle: "italic",
                    color: "#444",
                    marginTop: "1px",
                  }}
                >
                  {edu.school}
                </div>
              )}

              {/* Mô tả bổ sung */}
              {edu.description && (
                <ul
                  style={{
                    margin: "4px 0 0 0",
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
                      {renderBullet(bullet)}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>
      )}

      {/* ===== EXPERIENCE ===== */}
      {sectionVisibility?.showExperience !== false &&
        experience &&
        experience.length > 0 && (
          <section style={{ marginBottom: "16px" }}>
            <h2 style={sectionHeadingStyle}>Experience</h2>
            {experience.map((exp) => (
              <article key={exp.id} style={{ marginBottom: "12px" }}>
                {/* Job Title + Date bên phải */}
                <div style={flexRowStyle}>
                  <div>
                    <strong style={{ fontSize: "11pt" }}>{exp.title}</strong>
                  </div>
                  {(exp.startDate || exp.endDate) && (
                    <div style={dateStyle}>
                      {exp.startDate}
                      {exp.startDate && " – "}
                      {exp.endDate || "Present"}
                    </div>
                  )}
                </div>

                {/* Company + Location - italic */}
                {exp.company && (
                  <div
                    style={{
                      fontSize: "10pt",
                      fontStyle: "italic",
                      color: "#444",
                      marginTop: "1px",
                    }}
                  >
                    {exp.company}
                  </div>
                )}

                {/* Description dạng bullet points với key term bold */}
                {exp.description && (
                  <ul
                    style={{
                      margin: "5px 0 0 0",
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
                          lineHeight: "1.45",
                        }}
                      >
                        {renderBullet(bullet)}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </section>
        )}

      {/* ===== PROJECTS ===== */}
      {sectionVisibility?.showProjects !== false &&
        projects &&
        projects.length > 0 && (
          <section style={{ marginBottom: "16px" }}>
            <h2 style={sectionHeadingStyle}>Projects</h2>
            {projects.map((project) => (
              <article key={project.id} style={{ marginBottom: "14px" }}>
                {/* Project Name — Description + Date & Code link bên phải */}
                <div style={flexRowStyle}>
                  <div style={{ flex: 1 }}>
                    <strong style={{ fontSize: "11pt" }}>
                      {project.name}
                      {project.role && (
                        <span style={{ fontWeight: "400" }}>
                          {" "}
                          — {project.role}
                        </span>
                      )}
                    </strong>
                  </div>
                  <div
                    style={{
                      ...dateStyle,
                      display: "flex",
                      alignItems: "baseline",
                      gap: "6px",
                    }}
                  >
                    {(project.startDate || project.endDate) && (
                      <span>
                        {project.startDate}
                        {project.startDate && " – "}
                        {project.endDate || "Present"}
                      </span>
                    )}
                    {project.link && (
                      <>
                        <span style={{ color: "#999" }}>·</span>
                        <span style={codeLinkStyle}>Code</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Technologies - hiển thị inline dưới tên project */}
                {project.technologies && (
                  <div
                    style={{
                      fontSize: "9.5pt",
                      color: "#555",
                      marginTop: "2px",
                      fontStyle: "italic",
                    }}
                  >
                    {project.technologies}
                  </div>
                )}

                {/* Description dạng bullet points với key term bold */}
                {project.description && (
                  <ul
                    style={{
                      margin: "5px 0 0 0",
                      paddingLeft: "18px",
                      listStyleType: "disc",
                    }}
                  >
                    {parseBullets(project.description).map((bullet, idx) => (
                      <li
                        key={idx}
                        style={{
                          marginBottom: "3px",
                          fontSize: "10pt",
                          lineHeight: "1.45",
                        }}
                      >
                        {renderBullet(bullet)}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </section>
        )}

      {/* ===== TECHNICAL SKILLS - Dạng bảng 2 cột ===== */}
      {skills && skills.length > 0 && (
        <section style={{ marginBottom: "16px" }}>
          <h2 style={sectionHeadingStyle}>Technical Skills</h2>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "10pt",
              marginTop: "4px",
            }}
          >
            <tbody>
              {skills.map((skill) => (
                <tr key={skill.id}>
                  {/* Cột category - bold, width cố định */}
                  <td
                    style={{
                      fontWeight: "bold",
                      paddingRight: "16px",
                      paddingTop: "3px",
                      paddingBottom: "3px",
                      verticalAlign: "top",
                      whiteSpace: "nowrap",
                      width: "120px",
                      borderBottom: "none",
                    }}
                  >
                    {skill.name}
                  </td>
                  {/* Cột giá trị */}
                  <td
                    style={{
                      paddingTop: "3px",
                      paddingBottom: "3px",
                      verticalAlign: "top",
                      borderBottom: "none",
                      lineHeight: "1.4",
                    }}
                  >
                    {skill.level}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* ===== LANGUAGES ===== */}
      {languages && languages.length > 0 && (
        <section style={{ marginBottom: "16px" }}>
          <h2 style={sectionHeadingStyle}>Languages</h2>
          <div
            style={{
              fontSize: "10pt",
              marginTop: "4px",
            }}
          >
            {languages
              .map(
                (lang) => `${lang.name}${lang.level ? ` (${lang.level})` : ""}`
              )
              .join(" · ")}
          </div>
        </section>
      )}

      {/* ===== CERTIFICATIONS & AWARDS (nếu có) ===== */}
      {(personalInfo.certifications || personalInfo.awards) && (
        <section style={{ marginBottom: "16px" }}>
          <h2 style={sectionHeadingStyle}>Additional Information</h2>
          <div style={{ marginTop: "4px" }}>
            {personalInfo.certifications && (
              <div style={{ marginBottom: "4px", fontSize: "10pt" }}>
                <strong>Certifications:</strong> {personalInfo.certifications}
              </div>
            )}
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

export default TechModernTemplate;
