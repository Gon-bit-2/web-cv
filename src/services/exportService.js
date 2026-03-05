import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { toPng, toJpeg } from "html-to-image";
import { saveAs } from "file-saver";

/**
 * Enhanced Export Service for ATS-compliant CV
 * Supports multiple export formats: PDF (2 methods), PNG, JPEG, and print-ready HTML
 */

const CV_ELEMENT_ID = "cv-preview";

// Get the CV element
const getCVElement = () => {
  const element = document.getElementById(CV_ELEMENT_ID);
  if (!element) {
    throw new Error("CV Preview element not found");
  }
  return element;
};

/**
 * Export to PDF using html2canvas + jsPDF
 * Best for visual accuracy and complex layouts
 */
export const exportToPDF = async (filename = "cv-document.pdf") => {
  try {
    const element = getCVElement();

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");

    // A4 dimensions in mm
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = canvas.width;
    const imgHeight = canvas.height;

    // Calculate the ratio to fit the content width to the PDF width
    const ratio = pdfWidth / imgWidth;

    // Calculate the total height of the content in PDF units
    const contentHeightInPdf = imgHeight * ratio;

    let heightLeft = contentHeightInPdf;
    let position = 0;

    // Add the first page
    pdf.addImage(imgData, "PNG", 0, position, pdfWidth, contentHeightInPdf);
    heightLeft -= pdfHeight;

    // Add subsequent pages if the content is longer than one page
    while (heightLeft > 0) {
      position -= pdfHeight; // Move the image up for the next page
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, pdfWidth, contentHeightInPdf);
      heightLeft -= pdfHeight;
    }

    pdf.save(filename);
    return { success: true, message: "PDF exported successfully" };
  } catch (error) {
    console.error("PDF export failed:", error);
    return { success: false, message: error.message };
  }
};

/**
 * Export to PNG image
 * High quality image format with transparency support
 */
export const exportToPNG = async (filename = "cv-document.png") => {
  try {
    const element = getCVElement();

    const dataUrl = await toPng(element, {
      quality: 1.0,
      pixelRatio: 2,
      backgroundColor: "#ffffff",
    });

    const link = document.createElement("a");
    link.download = filename;
    link.href = dataUrl;
    link.click();

    return { success: true, message: "PNG exported successfully" };
  } catch (error) {
    console.error("PNG export failed:", error);
    return { success: false, message: error.message };
  }
};

/**
 * Export to JPEG image
 * Smaller file size, good for web sharing
 */
export const exportToJPEG = async (filename = "cv-document.jpg") => {
  try {
    const element = getCVElement();

    const dataUrl = await toJpeg(element, {
      quality: 0.95,
      pixelRatio: 2,
      backgroundColor: "#ffffff",
    });

    const link = document.createElement("a");
    link.download = filename;
    link.href = dataUrl;
    link.click();

    return { success: true, message: "JPEG exported successfully" };
  } catch (error) {
    console.error("JPEG export failed:", error);
    return { success: false, message: error.message };
  }
};

/**
 * Print the CV
 * Opens browser print dialog for direct printing or PDF save
 */
export const printCV = () => {
  try {
    window.print();
    return { success: true, message: "Print dialog opened" };
  } catch (error) {
    console.error("Print failed:", error);
    return { success: false, message: error.message };
  }
};

/**
 * Export HTML content as .txt file
 * Useful for ATS systems that prefer plain text
 */
export const exportToPlainText = async (
  cvData,
  filename = "cv-document.txt",
) => {
  try {
    const { personalInfo, experience, education, skills, languages } = cvData;

    let text = "";

    // Header
    text += `${personalInfo.fullName || "YOUR NAME"}\n`;
    if (personalInfo.jobTitle) text += `${personalInfo.jobTitle}\n`;
    text += "\n";
    if (personalInfo.email) text += `Email: ${personalInfo.email}\n`;
    if (personalInfo.phone) text += `Phone: ${personalInfo.phone}\n`;
    if (personalInfo.address) text += `Address: ${personalInfo.address}\n`;
    text += "\n";

    // Summary
    if (personalInfo.summary) {
      text += "PROFESSIONAL SUMMARY\n";
      text += "=".repeat(50) + "\n";
      text += `${personalInfo.summary}\n\n`;
    }

    // Skills
    if (skills && skills.length > 0) {
      text += "SKILLS\n";
      text += "=".repeat(50) + "\n";
      skills.forEach((skill) => {
        text += `• ${skill.name}`;
        if (skill.level) text += ` - ${skill.level}`;
        text += "\n";
      });
      text += "\n";
    }

    // Experience
    if (experience && experience.length > 0) {
      text += "PROFESSIONAL EXPERIENCE\n";
      text += "=".repeat(50) + "\n";
      experience.forEach((exp) => {
        text += `${exp.title}\n`;
        text += `${exp.company}`;
        if (exp.startDate || exp.endDate) {
          text += ` | ${exp.startDate} - ${exp.endDate || "Present"}`;
        }
        text += "\n";
        if (exp.description) text += `${exp.description}\n`;
        text += "\n";
      });
    }

    // Education
    if (education && education.length > 0) {
      text += "EDUCATION\n";
      text += "=".repeat(50) + "\n";
      education.forEach((edu) => {
        text += `${edu.degree}\n`;
        text += `${edu.school}`;
        if (edu.startDate || edu.endDate) {
          text += ` | ${edu.startDate} - ${edu.endDate || "Present"}`;
        }
        text += "\n";
        if (edu.description) text += `${edu.description}\n`;
        text += "\n";
      });
    }

    // Languages
    if (languages && languages.length > 0) {
      text += "LANGUAGES\n";
      text += "=".repeat(50) + "\n";
      languages.forEach((lang) => {
        text += `• ${lang.name}`;
        if (lang.level) text += ` - ${lang.level}`;
        text += "\n";
      });
    }

    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    saveAs(blob, filename);

    return { success: true, message: "Plain text exported successfully" };
  } catch (error) {
    console.error("Plain text export failed:", error);
    return { success: false, message: error.message };
  }
};

/**
 * Export all formats at once
 */
export const exportAll = async (cvData) => {
  const timestamp = new Date().toISOString().split("T")[0];
  const basename = `cv-${timestamp}`;

  const results = await Promise.allSettled([
    exportToPDF(`${basename}.pdf`),
    exportToPNG(`${basename}.png`),
    exportToJPEG(`${basename}.jpg`),
    exportToPlainText(cvData, `${basename}.txt`),
  ]);

  const summary = results.map((result, index) => {
    const formats = ["PDF", "PNG", "JPEG", "TXT"];
    return {
      format: formats[index],
      status: result.status,
      message: result.value?.message || result.reason,
    };
  });

  return summary;
};

// Legacy support
export const exportPDF = exportToPDF;

export default {
  exportToPDF,
  exportToPNG,
  exportToJPEG,
  exportToPlainText,
  printCV,
  exportAll,
};
