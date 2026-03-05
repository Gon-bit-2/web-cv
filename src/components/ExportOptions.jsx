import React, { useState } from "react";
import { useCV } from "../context/CVContextDefinition";
import {
  exportToPDF,
  exportToPNG,
  exportToJPEG,
  exportToPlainText,
  printCV,
  exportAll,
} from "../services/exportService";

const ExportOptions = () => {
  const { cvData } = useCV();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleExport = async (exportFunction, ...args) => {
    setLoading(true);
    setMessage("");

    try {
      const result = await exportFunction(...args);
      setMessage(result.message || "Export completed");

      // Clear message after 3 seconds
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      setMessage(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleExportAll = async () => {
    setLoading(true);
    setMessage("Exporting all formats...");

    try {
      const results = await exportAll(cvData);
      const successCount = results.filter(
        (r) => r.status === "fulfilled",
      ).length;
      setMessage(
        `Exported ${successCount}/${results.length} formats successfully`,
      );

      setTimeout(() => setMessage(""), 4000);
    } catch (error) {
      setMessage(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="export-options" style={styles.container}>
      <h3 style={styles.title}>Export Options</h3>

      <div style={styles.buttonGrid}>
        <button
          onClick={() => handleExport(exportToPDF)}
          disabled={loading}
          style={styles.button}
          title="Export as PDF - Best for ATS systems"
        >
          📄 Export PDF
        </button>

        <button
          onClick={() => handleExport(exportToPNG)}
          disabled={loading}
          style={styles.button}
          title="Export as PNG image"
        >
          🖼️ Export PNG
        </button>

        <button
          onClick={() => handleExport(exportToJPEG)}
          disabled={loading}
          style={styles.button}
          title="Export as JPEG image"
        >
          🎨 Export JPEG
        </button>

        <button
          onClick={() => handleExport(exportToPlainText, cvData)}
          disabled={loading}
          style={styles.button}
          title="Export as plain text - Highly ATS-compatible"
        >
          📝 Export TXT
        </button>

        <button
          onClick={() => handleExport(printCV)}
          disabled={loading}
          style={styles.button}
          title="Print or save as PDF via browser"
        >
          🖨️ Print
        </button>

        <button
          onClick={handleExportAll}
          disabled={loading}
          style={{ ...styles.button, ...styles.exportAllButton }}
          title="Export all formats at once"
        >
          📦 Export All
        </button>
      </div>

      {message && <div style={styles.message}>{message}</div>}

      {loading && <div style={styles.loading}>Processing...</div>}

      <div style={styles.tips}>
        <strong>💡 ATS Tips:</strong>
        <ul style={styles.tipsList}>
          <li>PDF and TXT formats are most ATS-friendly</li>
          <li>Use standard fonts (Arial, Calibri, Times New Roman)</li>
          <li>Avoid complex layouts, tables, and graphics</li>
          <li>Include relevant keywords from job description</li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  title: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "15px",
    color: "#333",
  },
  buttonGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
    gap: "10px",
    marginBottom: "15px",
  },
  button: {
    padding: "10px 15px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    transition: "all 0.3s ease",
    "&:hover": {
      backgroundColor: "#0056b3",
    },
    "&:disabled": {
      backgroundColor: "#ccc",
      cursor: "not-allowed",
    },
  },
  exportAllButton: {
    backgroundColor: "#28a745",
    gridColumn: "span 2",
  },
  message: {
    padding: "10px",
    backgroundColor: "#d4edda",
    color: "#155724",
    borderRadius: "4px",
    marginBottom: "10px",
    fontSize: "14px",
  },
  loading: {
    padding: "10px",
    backgroundColor: "#fff3cd",
    color: "#856404",
    borderRadius: "4px",
    marginBottom: "10px",
    fontSize: "14px",
    textAlign: "center",
  },
  tips: {
    marginTop: "15px",
    padding: "15px",
    backgroundColor: "#e7f3ff",
    borderRadius: "6px",
    fontSize: "13px",
    color: "#004085",
  },
  tipsList: {
    marginTop: "8px",
    marginBottom: "0",
    paddingLeft: "20px",
  },
};

export default ExportOptions;
