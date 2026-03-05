import { useState } from "react";
import { translateText } from "../services/translationService";
import { CVContext } from "./CVContextDefinition";

const initialCVState = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    address: "",
    summary: "",
    jobTitle: "",
    profilePhoto: "", // Base64 image data or URL
    website: "", // Website/portfolio URL
    certifications: "", // Comma-separated certifications
    awards: "", // Comma-separated awards/activities
  },
  experience: [], // { id, title, company, startDate, endDate, description }
  education: [], // { id, degree, school, startDate, endDate }
  skills: [], // { id, name, level }
  languages: [], // { id, name, level }
  projects: [], // { id, name, description, technologies, link, startDate, endDate, role, teamSize }
};

export const CVProvider = ({ children }) => {
  const [cvData, setCvData] = useState(initialCVState);
  const [language, setLanguage] = useState("en"); // 'en', 'vi', 'fr', etc.
  const [isTranslating, setIsTranslating] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState("ats"); // 'ats' | 'harvard'
  const [sectionVisibility, setSectionVisibility] = useState({
    showExperience: true,
    showProjects: true,
  });

  const updatePersonalInfo = (field, value) => {
    setCvData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const addExperience = () => {
    setCvData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: Date.now(),
          title: "",
          company: "",
          startDate: "",
          endDate: "",
          description: "",
        },
      ],
    }));
  };

  const updateExperience = (id, field, value) => {
    setCvData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp,
      ),
    }));
  };

  const removeExperience = (id) => {
    setCvData((prev) => ({
      ...prev,
      experience: prev.experience.filter((exp) => exp.id !== id),
    }));
  };

  const addEducation = () => {
    setCvData((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: Date.now(),
          school: "",
          degree: "",
          startDate: "",
          endDate: "",
          description: "",
        },
      ],
    }));
  };

  const updateEducation = (id, field, value) => {
    setCvData((prev) => ({
      ...prev,
      education: prev.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu,
      ),
    }));
  };

  const removeEducation = (id) => {
    setCvData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  const addSkill = () => {
    setCvData((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        { id: Date.now(), name: "", level: "Intermediate" },
      ],
    }));
  };

  const updateSkill = (id, field, value) => {
    setCvData((prev) => ({
      ...prev,
      skills: prev.skills.map((skill) =>
        skill.id === id ? { ...skill, [field]: value } : skill,
      ),
    }));
  };

  const removeSkill = (id) => {
    setCvData((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill.id !== id),
    }));
  };

  const addProject = () => {
    setCvData((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: Date.now(),
          name: "",
          description: "",
          technologies: "",
          link: "",
          startDate: "",
          endDate: "",
          role: "",
          teamSize: "",
        },
      ],
    }));
  };

  const updateProject = (id, field, value) => {
    setCvData((prev) => ({
      ...prev,
      projects: prev.projects.map((project) =>
        project.id === id ? { ...project, [field]: value } : project,
      ),
    }));
  };

  const removeProject = (id) => {
    setCvData((prev) => ({
      ...prev,
      projects: prev.projects.filter((project) => project.id !== id),
    }));
  };

  const toggleSectionVisibility = (section) => {
    setSectionVisibility((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const triggerTranslation = async (targetLang) => {
    if (targetLang === language) return;

    setIsTranslating(true);
    try {
      // Deep clone to avoid mutating state directly during async
      const newCvData = JSON.parse(JSON.stringify(cvData));

      // Translate Personal Info
      newCvData.personalInfo.summary = await translateText(
        newCvData.personalInfo.summary,
        targetLang,
      );
      newCvData.personalInfo.jobTitle = await translateText(
        newCvData.personalInfo.jobTitle,
        targetLang,
      );

      // Translate Experience
      if (newCvData.experience) {
        for (let exp of newCvData.experience) {
          exp.title = await translateText(exp.title, targetLang);
          exp.description = await translateText(exp.description, targetLang);
        }
      }

      // Translate Education
      if (newCvData.education) {
        for (let edu of newCvData.education) {
          edu.degree = await translateText(edu.degree, targetLang);
          edu.description = await translateText(edu.description, targetLang);
        }
      }

      // Translate Skills (optional, maybe names like "Communication" need translation)
      if (newCvData.skills) {
        for (let skill of newCvData.skills) {
          skill.name = await translateText(skill.name, targetLang);
        }
      }

      // Translate Projects
      if (newCvData.projects) {
        for (let project of newCvData.projects) {
          project.name = await translateText(project.name, targetLang);
          project.description = await translateText(
            project.description,
            targetLang,
          );
        }
      }

      setCvData(newCvData);
      setLanguage(targetLang);
    } catch (error) {
      console.error("Translation failed", error);
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <CVContext.Provider
      value={{
        cvData,
        updatePersonalInfo,
        addExperience,
        addProject,
        updateProject,
        removeProject,
        sectionVisibility,
        toggleSectionVisibility,
        updateExperience,
        removeExperience,
        addEducation,
        updateEducation,
        removeEducation,
        addSkill,
        updateSkill,
        removeSkill,
        language,
        setLanguage: triggerTranslation,
        isTranslating,
        selectedTemplate,
        setSelectedTemplate,
      }}
    >
      {children}
    </CVContext.Provider>
  );
};
