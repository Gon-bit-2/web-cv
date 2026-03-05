import React, { useState, useMemo } from "react";
import { useCV } from "../context/CVContextDefinition";
import {
  calculateATSScore,
  extractKeywords,
  checkKeywordMatch,
} from "../services/atsOptimizationService";

const ATSOptimizer = () => {
  const { cvData } = useCV();
  const [jobDescription, setJobDescription] = useState("");
  const [keywordMatch, setKeywordMatch] = useState(null);
  const [showKeywordAnalysis, setShowKeywordAnalysis] = useState(false);

  // Calculate ATS score using useMemo for better performance
  const atsScore = useMemo(() => calculateATSScore(cvData), [cvData]);

  const handleAnalyzeJobDescription = () => {
    if (!jobDescription.trim()) {
      alert("Please enter a job description");
      return;
    }

    const extractedKeywords = extractKeywords(jobDescription);

    const match = checkKeywordMatch(cvData, extractedKeywords);
    setKeywordMatch(match);
    setShowKeywordAnalysis(true);
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>ATS Optimization</h3>

      {/* ATS Score Display */}
      {atsScore && (
        <div style={styles.scoreCard}>
          <div style={styles.scoreHeader}>
            <h4 style={styles.scoreTitle}>Your ATS Score</h4>
            <div
              style={{
                ...styles.scoreCircle,
                borderColor: atsScore.level.color,
              }}
            >
              <span style={{ fontSize: "24px", fontWeight: "bold" }}>
                {atsScore.percentage}%
              </span>
            </div>
          </div>

          <div style={{ ...styles.level, color: atsScore.level.color }}>
            {atsScore.level.level}
          </div>

          {/* Score Bar */}
          <div style={styles.progressBar}>
            <div
              style={{
                ...styles.progressFill,
                width: `${atsScore.percentage}%`,
                backgroundColor: atsScore.level.color,
              }}
            />
          </div>

          {/* Recommendations */}
          {atsScore.recommendations.length > 0 && (
            <div style={styles.recommendations}>
              <strong>Recommendations:</strong>
              <ul style={styles.recommendationList}>
                {atsScore.recommendations.map((rec, index) => (
                  <li key={index}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Job Description Analysis */}
      <div style={styles.jobDescSection}>
        <h4 style={styles.sectionTitle}>Keyword Optimization</h4>
        <p style={styles.helpText}>
          Paste a job description to analyze keyword matches
        </p>

        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste job description here..."
          style={styles.textarea}
          rows={6}
        />

        <button
          onClick={handleAnalyzeJobDescription}
          style={styles.analyzeButton}
        >
          🔍 Analyze Keywords
        </button>
      </div>

      {/* Keyword Analysis Results */}
      {showKeywordAnalysis && keywordMatch && (
        <div style={styles.keywordResults}>
          <h4 style={styles.sectionTitle}>Keyword Match Results</h4>

          <div style={styles.matchStats}>
            <div style={styles.statBox}>
              <div style={styles.statNumber}>
                {keywordMatch.matchPercentage}%
              </div>
              <div style={styles.statLabel}>Match Rate</div>
            </div>
            <div style={styles.statBox}>
              <div style={styles.statNumber}>{keywordMatch.matchedCount}</div>
              <div style={styles.statLabel}>Matched</div>
            </div>
            <div style={styles.statBox}>
              <div style={styles.statNumber}>{keywordMatch.missing.length}</div>
              <div style={styles.statLabel}>Missing</div>
            </div>
          </div>

          {/* Missing Keywords */}
          {keywordMatch.missing.length > 0 && (
            <div style={styles.missingKeywords}>
              <strong>⚠️ Missing Important Keywords:</strong>
              <div style={styles.keywordTags}>
                {keywordMatch.missing.slice(0, 10).map((keyword, index) => (
                  <span key={index} style={styles.keywordTag}>
                    {keyword.word}
                  </span>
                ))}
              </div>
              <p style={styles.keywordAdvice}>
                Consider adding these keywords naturally to your CV if they
                match your experience.
              </p>
            </div>
          )}

          {/* Matched Keywords */}
          {keywordMatch.matched.length > 0 && (
            <div style={styles.matchedKeywords}>
              <strong>✅ Matched Keywords:</strong>
              <div style={styles.keywordTags}>
                {keywordMatch.matched.slice(0, 10).map((keyword, index) => (
                  <span key={index} style={styles.keywordTagMatched}>
                    {keyword.word}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ATS Best Practices */}
      <div style={styles.bestPractices}>
        <h4 style={styles.sectionTitle}>📋 ATS Best Practices</h4>
        <ul style={styles.practicesList}>
          <li>
            ✓ Use standard section headings (Experience, Education, Skills)
          </li>
          <li>✓ Include keywords from job description naturally</li>
          <li>✓ Use simple, clean formatting without tables or columns</li>
          <li>✓ Save as PDF or plain text for best compatibility</li>
          <li>✓ Use standard fonts (Arial, Calibri, Times New Roman)</li>
          <li>✓ Spell out acronyms at least once</li>
          <li>✓ Use bullet points for easy scanning</li>
          <li>✓ Include measurable achievements with numbers</li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  title: {
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#333",
  },
  scoreCard: {
    padding: "20px",
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  scoreHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
  },
  scoreTitle: {
    margin: 0,
    fontSize: "18px",
  },
  scoreCircle: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    border: "4px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  level: {
    fontSize: "16px",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  progressBar: {
    width: "100%",
    height: "10px",
    backgroundColor: "#e9ecef",
    borderRadius: "5px",
    overflow: "hidden",
    marginBottom: "15px",
  },
  progressFill: {
    height: "100%",
    transition: "width 0.3s ease",
  },
  recommendations: {
    marginTop: "15px",
    fontSize: "14px",
  },
  recommendationList: {
    marginTop: "8px",
    paddingLeft: "20px",
  },
  jobDescSection: {
    marginBottom: "20px",
  },
  sectionTitle: {
    fontSize: "16px",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "#333",
  },
  helpText: {
    fontSize: "13px",
    color: "#666",
    marginBottom: "10px",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #ddd",
    fontSize: "14px",
    fontFamily: "inherit",
    resize: "vertical",
    marginBottom: "10px",
    boxSizing: "border-box",
  },
  analyzeButton: {
    padding: "10px 20px",
    backgroundColor: "#17a2b8",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
  },
  keywordResults: {
    padding: "20px",
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  matchStats: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
    marginBottom: "20px",
  },
  statBox: {
    textAlign: "center",
    padding: "15px",
    backgroundColor: "white",
    borderRadius: "6px",
  },
  statNumber: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#007bff",
  },
  statLabel: {
    fontSize: "12px",
    color: "#666",
    marginTop: "5px",
  },
  missingKeywords: {
    marginBottom: "15px",
  },
  matchedKeywords: {
    marginBottom: "15px",
  },
  keywordTags: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginTop: "10px",
  },
  keywordTag: {
    padding: "5px 12px",
    backgroundColor: "#ffc107",
    color: "#000",
    borderRadius: "15px",
    fontSize: "12px",
    fontWeight: "500",
  },
  keywordTagMatched: {
    padding: "5px 12px",
    backgroundColor: "#28a745",
    color: "white",
    borderRadius: "15px",
    fontSize: "12px",
    fontWeight: "500",
  },
  keywordAdvice: {
    fontSize: "12px",
    color: "#666",
    marginTop: "10px",
    fontStyle: "italic",
  },
  bestPractices: {
    padding: "20px",
    backgroundColor: "#e7f3ff",
    borderRadius: "8px",
  },
  practicesList: {
    marginTop: "10px",
    paddingLeft: "20px",
    fontSize: "14px",
    lineHeight: "1.8",
  },
};

export default ATSOptimizer;
