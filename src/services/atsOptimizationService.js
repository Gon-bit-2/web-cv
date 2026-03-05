/**
 * ATS Optimization Utilities
 * Helper functions for improving ATS compatibility
 */

/**
 * Calculate ATS score based on best practices
 * @param {Object} cvData - The CV data object
 * @returns {Object} Score and recommendations
 */
export const calculateATSScore = (cvData) => {
  let score = 0;
  const maxScore = 100;
  const recommendations = [];

  // Check personal info completeness (20 points)
  const { personalInfo, experience, education, skills, projects } = cvData;

  if (personalInfo.fullName && personalInfo.fullName.length > 2) {
    score += 5;
  } else {
    recommendations.push("Add your full name");
  }

  if (personalInfo.email && personalInfo.email.includes("@")) {
    score += 5;
  } else {
    recommendations.push("Add a valid email address");
  }

  if (personalInfo.phone) {
    score += 5;
  } else {
    recommendations.push("Add phone number");
  }

  if (personalInfo.summary && personalInfo.summary.length > 50) {
    score += 5;
  } else {
    recommendations.push("Add a professional summary (at least 50 characters)");
  }

  // Check experience OR projects section (30 points)
  // Allow either experience or projects to count for this section
  const hasExperience = experience && experience.length > 0;
  const hasProjects = projects && projects.length > 0;

  if (hasExperience || hasProjects) {
    score += 15;

    const hasDetailedExperience = experience?.some(
      (exp) => exp.description && exp.description.length > 100,
    );
    const hasDetailedProjects = projects?.some(
      (proj) => proj.description && proj.description.length > 100,
    );

    if (hasDetailedExperience || hasDetailedProjects) {
      score += 15;
    } else {
      recommendations.push(
        "Add detailed descriptions to your work experience or projects",
      );
    }
  } else {
    recommendations.push("Add work experience or projects");
  }

  // Check education section (20 points)
  if (education && education.length > 0) {
    score += 20;
  } else {
    recommendations.push("Add education information");
  }

  // Check skills section (20 points)
  if (skills && skills.length >= 5) {
    score += 20;
  } else if (skills && skills.length > 0) {
    score += 10;
    recommendations.push(
      "Add at least 5 relevant skills for better ATS scoring",
    );
  } else {
    recommendations.push("Add your professional skills");
  }

  // Check formatting best practices (10 points)
  const allItems = [...(experience || []), ...(projects || [])];
  const hasProperDates =
    allItems.length === 0 ||
    allItems.every((item) => item.startDate && item.endDate);
  if (hasProperDates) {
    score += 5;
  } else {
    recommendations.push(
      "Add start and end dates for all experiences and projects",
    );
  }

  const hasJobTitles =
    experience?.length === 0 || experience?.every((exp) => exp.title);
  const hasProjectNames =
    projects?.length === 0 || projects?.every((proj) => proj.name);
  if (hasJobTitles && hasProjectNames) {
    score += 5;
  } else {
    recommendations.push("Add titles for all experiences and project names");
  }

  return {
    score: Math.min(score, maxScore),
    maxScore,
    percentage: Math.round((score / maxScore) * 100),
    recommendations,
    level: getScoreLevel(score),
  };
};

/**
 * Get score level description
 */
const getScoreLevel = (score) => {
  if (score >= 80) return { level: "Excellent", color: "#28a745" };
  if (score >= 60) return { level: "Good", color: "#ffc107" };
  if (score >= 40) return { level: "Fair", color: "#fd7e14" };
  return { level: "Needs Improvement", color: "#dc3545" };
};

/**
 * Extract and highlight keywords from job description
 * @param {string} jobDescription - The job description text
 * @returns {Array} List of extracted keywords
 */
export const extractKeywords = (jobDescription) => {
  if (!jobDescription) return [];

  // Common stop words to filter out
  const stopWords = new Set([
    "the",
    "a",
    "an",
    "and",
    "or",
    "but",
    "in",
    "on",
    "at",
    "to",
    "for",
    "of",
    "with",
    "by",
    "from",
    "as",
    "is",
    "was",
    "are",
    "were",
    "been",
    "be",
    "have",
    "has",
    "had",
    "do",
    "does",
    "did",
    "will",
    "would",
    "could",
    "should",
    "may",
    "might",
    "must",
    "can",
    "this",
    "that",
    "these",
    "those",
  ]);

  // Extract words and filter
  const words = jobDescription
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 3 && !stopWords.has(word));

  // Count frequency
  const frequency = {};
  words.forEach((word) => {
    frequency[word] = (frequency[word] || 0) + 1;
  });

  // Sort by frequency and return top keywords
  return Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([word, count]) => ({ word, count }));
};

/**
 * Check if CV contains important keywords
 * @param {Object} cvData - The CV data
 * @param {Array} keywords - List of keywords to check
 * @returns {Object} Match results
 */
export const checkKeywordMatch = (cvData, keywords) => {
  const cvText = JSON.stringify(cvData).toLowerCase();

  const matches = keywords.filter((keyword) =>
    cvText.includes(keyword.word.toLowerCase()),
  );

  const missing = keywords.filter(
    (keyword) => !cvText.includes(keyword.word.toLowerCase()),
  );

  return {
    matchedCount: matches.length,
    totalCount: keywords.length,
    matchPercentage: Math.round((matches.length / keywords.length) * 100),
    matched: matches,
    missing: missing,
  };
};

/**
 * Validate CV structure for ATS compatibility
 */
export const validateATSStructure = (cvData) => {
  const issues = [];
  const warnings = [];

  // Check for essential sections
  if (!cvData.personalInfo.fullName) {
    issues.push("Missing full name");
  }

  if (!cvData.personalInfo.email) {
    issues.push("Missing email address");
  }

  if (!cvData.experience || cvData.experience.length === 0) {
    warnings.push("No work experience added");
  }

  if (!cvData.education || cvData.education.length === 0) {
    warnings.push("No education information added");
  }

  if (!cvData.skills || cvData.skills.length === 0) {
    warnings.push("No skills listed");
  }

  // Check for potential ATS parsing issues
  if (
    cvData.personalInfo.fullName &&
    cvData.personalInfo.fullName.includes("_")
  ) {
    warnings.push("Avoid underscores in names, use spaces instead");
  }

  return {
    isValid: issues.length === 0,
    issues,
    warnings,
  };
};

/**
 * Suggest section ordering for optimal ATS parsing
 */
export const suggestSectionOrder = (cvData) => {
  const sections = [];

  // Always start with personal info
  sections.push({ name: "Personal Information", priority: 1, required: true });

  // Professional summary should be early
  if (cvData.personalInfo.summary) {
    sections.push({
      name: "Professional Summary",
      priority: 2,
      required: false,
    });
  }

  // Skills before experience for technical roles
  if (cvData.skills && cvData.skills.length > 0) {
    sections.push({ name: "Skills", priority: 3, recommended: true });
  }

  // Experience is crucial
  if (cvData.experience && cvData.experience.length > 0) {
    sections.push({
      name: "Professional Experience",
      priority: 4,
      required: true,
    });
  }

  // Education
  if (cvData.education && cvData.education.length > 0) {
    sections.push({ name: "Education", priority: 5, required: true });
  }

  // Languages and other sections
  if (cvData.languages && cvData.languages.length > 0) {
    sections.push({ name: "Languages", priority: 6, recommended: false });
  }

  return sections;
};

export default {
  calculateATSScore,
  extractKeywords,
  checkKeywordMatch,
  validateATSStructure,
  suggestSectionOrder,
};
