import React from "react";
import { useCV } from "../context/CVContextDefinition";

const Header = () => {
  const { language, setLanguage, isTranslating } = useCV();

  const handleLangChange = (e) => {
    setLanguage(e.target.value);
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "var(--spacing-md)",
        padding: "var(--spacing-md) 0",
      }}
    >
      <div>
        <h1 style={{ color: "var(--primary-color)", marginBottom: "5px" }}>
          CV Builder Pro
        </h1>
        <p
          style={{
            fontSize: "0.9em",
            color: "var(--text-secondary)",
            margin: 0,
          }}
        >
          🎯 ATS-Optimized • 📄 Multi-Format Export • 🌍 Multi-Language
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: "var(--spacing-md)",
          alignItems: "center",
        }}
      >
        {isTranslating && (
          <span style={{ color: "var(--accent-color)" }}>Translating...</span>
        )}
        <select
          value={language}
          onChange={handleLangChange}
          className="btn btn-outline"
          disabled={isTranslating}
          title="Select language for translation"
        >
          <option value="en">🇬🇧 English</option>
          <option value="vi">🇻🇳 Tiếng Việt</option>
          <option value="fr">🇫🇷 Français</option>
          <option value="de">🇩🇪 Deutsch</option>
        </select>
      </div>
    </header>
  );
};

export default Header;
