import React from "react";
import { useCV } from "../context/CVContextDefinition";
import ATSTemplate from "./templates/ATSTemplate";
import HarvardTemplate from "./templates/HarvardTemplate";
import TechModernTemplate from "./templates/TechModernTemplate";
import ExportOptions from "./ExportOptions";

/** Danh sách các template CV có sẵn */
const templates = [
  { id: "ats", label: "📄 ATS Classic" },
  { id: "harvard", label: "🎓 Harvard" },
  { id: "techmodern", label: "💻 Tech Modern" },
];

const Preview = () => {
  const { cvData, sectionVisibility, selectedTemplate, setSelectedTemplate } =
    useCV();

  /** Render template CV dựa trên lựa chọn của người dùng */
  const renderTemplate = () => {
    switch (selectedTemplate) {
      case "harvard":
        return (
          <HarvardTemplate
            cvData={cvData}
            sectionVisibility={sectionVisibility}
          />
        );
      case "techmodern":
        return (
          <TechModernTemplate
            cvData={cvData}
            sectionVisibility={sectionVisibility}
          />
        );
      case "ats":
      default:
        return (
          <ATSTemplate cvData={cvData} sectionVisibility={sectionVisibility} />
        );
    }
  };

  return (
    <div className="preview-container" style={styles.container}>
      {/* Template Selector */}
      <div style={styles.templateSelector}>
        <span style={styles.selectorLabel}>Chọn mẫu CV:</span>
        <div style={styles.templateButtons}>
          {templates.map((tpl) => (
            <button
              key={tpl.id}
              onClick={() => setSelectedTemplate(tpl.id)}
              style={{
                ...styles.templateBtn,
                ...(selectedTemplate === tpl.id
                  ? styles.templateBtnActive
                  : {}),
              }}
            >
              {tpl.label}
            </button>
          ))}
        </div>
      </div>

      <ExportOptions />

      <div style={styles.previewWrapper}>{renderTemplate()}</div>
    </div>
  );
};

const styles = {
  container: {
    height: "100%",
    overflowY: "auto",
    backgroundColor: "#ccc",
    padding: "20px",
  },
  previewWrapper: {
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
  },
  templateSelector: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "15px",
    padding: "12px 16px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  selectorLabel: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#333",
    whiteSpace: "nowrap",
  },
  templateButtons: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },
  templateBtn: {
    padding: "8px 18px",
    fontSize: "13px",
    fontWeight: "500",
    border: "2px solid #e0e0e0",
    borderRadius: "8px",
    backgroundColor: "#f8f9fa",
    color: "#555",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  templateBtnActive: {
    borderColor: "#2563eb",
    backgroundColor: "#eef2ff",
    color: "#2563eb",
    fontWeight: "600",
    boxShadow: "0 0 0 1px #2563eb",
  },
};

export default Preview;
