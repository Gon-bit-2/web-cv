import React from "react";
import { useCV } from "../../context/CVContextDefinition";

const PersonalForm = () => {
  const { cvData, updatePersonalInfo } = useCV();
  const { personalInfo } = cvData;

  const handleChange = (e) => {
    const { name, value } = e.target;
    updatePersonalInfo(name, value);
  };

  return (
    <section>
      <h3
        style={{
          marginBottom: "var(--spacing-md)",
          color: "var(--secondary-color)",
        }}
      >
        Personal Details
      </h3>
      <div style={{ display: "grid", gap: "var(--spacing-md)" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "var(--spacing-md)",
          }}
        >
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "var(--spacing-xs)",
                fontSize: "0.9em",
              }}
            >
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={personalInfo.fullName}
              onChange={handleChange}
              placeholder="John Doe"
              style={{
                width: "100%",
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid var(--border-color)",
              }}
            />
          </div>
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "var(--spacing-xs)",
                fontSize: "0.9em",
              }}
            >
              Job Title
            </label>
            <input
              type="text"
              name="jobTitle"
              value={personalInfo.jobTitle}
              onChange={handleChange}
              placeholder="Software Engineer"
              style={{
                width: "100%",
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid var(--border-color)",
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "var(--spacing-md)",
          }}
        >
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "var(--spacing-xs)",
                fontSize: "0.9em",
              }}
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              value={personalInfo.email}
              onChange={handleChange}
              placeholder="email@example.com"
              style={{
                width: "100%",
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid var(--border-color)",
              }}
            />
          </div>
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "var(--spacing-xs)",
                fontSize: "0.9em",
              }}
            >
              Phone
            </label>
            <input
              type="text"
              name="phone"
              value={personalInfo.phone}
              onChange={handleChange}
              placeholder="+1 234 567 890"
              style={{
                width: "100%",
                padding: "8px",
                borderRadius: "4px",
                border: "1px solid var(--border-color)",
              }}
            />
          </div>
        </div>

        <div>
          <label
            style={{
              display: "block",
              marginBottom: "var(--spacing-xs)",
              fontSize: "0.9em",
            }}
          >
            Address
          </label>
          <input
            type="text"
            name="address"
            value={personalInfo.address}
            onChange={handleChange}
            placeholder="New York, NY"
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid var(--border-color)",
            }}
          />
        </div>

        <div>
          <label
            style={{
              display: "block",
              marginBottom: "var(--spacing-xs)",
              fontSize: "0.9em",
            }}
          >
            Website / Portfolio
          </label>
          <input
            type="text"
            name="website"
            value={personalInfo.website || ""}
            onChange={handleChange}
            placeholder="www.yourwebsite.com"
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid var(--border-color)",
            }}
          />
        </div>

        <div>
          <label
            style={{
              display: "block",
              marginBottom: "var(--spacing-xs)",
              fontSize: "0.9em",
            }}
          >
            Certifications
          </label>
          <input
            type="text"
            name="certifications"
            value={personalInfo.certifications || ""}
            onChange={handleChange}
            placeholder="PDE License, Project Management Tech (PMT)..."
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid var(--border-color)",
            }}
          />
        </div>

        <div>
          <label
            style={{
              display: "block",
              marginBottom: "var(--spacing-xs)",
              fontSize: "0.9em",
            }}
          >
            Awards / Activities
          </label>
          <input
            type="text"
            name="awards"
            value={personalInfo.awards || ""}
            onChange={handleChange}
            placeholder="Best Employee 2024, Onboarding Project Lead..."
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid var(--border-color)",
            }}
          />
        </div>

        <div>
          <label
            style={{
              display: "block",
              marginBottom: "var(--spacing-xs)",
              fontSize: "0.9em",
            }}
          >
            Professional Summary
          </label>
          <textarea
            name="summary"
            value={personalInfo.summary}
            onChange={handleChange}
            placeholder="Brief summary of your career..."
            rows="4"
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "4px",
              border: "1px solid var(--border-color)",
              resize: "vertical",
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default PersonalForm;
