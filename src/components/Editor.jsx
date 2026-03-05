import React, { useState } from "react";
import PersonalForm from "./forms/PersonalForm";
import ProfilePhotoUpload from "./forms/ProfilePhotoUpload";
import SectionToggle from "./forms/SectionToggle";
import ExperienceForm from "./forms/ExperienceForm";
import ProjectsForm from "./forms/ProjectsForm";
import EducationForm from "./forms/EducationForm";
import SkillsForm from "./forms/SkillsForm";
import HarvardEditorForm from "./forms/HarvardEditorForm";
import ATSOptimizer from "./ATSOptimizer";
import { useCV } from "../context/CVContextDefinition";

const Editor = () => {
  const [activeTab, setActiveTab] = useState("edit");
  const { sectionVisibility, selectedTemplate } = useCV();

  const renderEditForm = () => {
    if (selectedTemplate === "harvard") {
      return <HarvardEditorForm />;
    }

    // Default: ATS Classic form
    return (
      <>
        <h2
          style={{
            paddingBottom: "var(--spacing-md)",
            borderBottom: "1px solid var(--border-color)",
            marginBottom: "var(--spacing-lg)",
          }}
        >
          CV Editor
        </h2>
        <ProfilePhotoUpload />
        <PersonalForm />
        <SectionToggle />
        {sectionVisibility.showExperience && <ExperienceForm />}
        {sectionVisibility.showProjects && <ProjectsForm />}
        <EducationForm />
        <SkillsForm />
      </>
    );
  };

  return (
    <div className="card" style={{ height: "100%", overflowY: "auto" }}>
      {/* Tab Navigation */}
      <div style={styles.tabContainer}>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === "edit" ? styles.activeTab : {}),
          }}
          onClick={() => setActiveTab("edit")}
        >
          ✏️ Edit CV
        </button>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === "optimize" ? styles.activeTab : {}),
          }}
          onClick={() => setActiveTab("optimize")}
        >
          🎯 ATS Optimizer
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "edit" ? renderEditForm() : <ATSOptimizer />}
    </div>
  );
};

const styles = {
  tabContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    borderBottom: "2px solid #e9ecef",
  },
  tab: {
    padding: "10px 20px",
    backgroundColor: "transparent",
    border: "none",
    borderBottom: "3px solid transparent",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    color: "#666",
    transition: "all 0.3s ease",
  },
  activeTab: {
    color: "#007bff",
    borderBottomColor: "#007bff",
  },
};

export default Editor;
