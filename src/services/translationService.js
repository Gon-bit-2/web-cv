/**
 * Simulates a translation service.
 * In a real app, this would call Google Translate API or similar.
 */
export const translateText = async (text, targetLang) => {
  if (!text) return "";

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Simple Mock: Append [Lang] to text
  // e.g. "Software Engineer" -> "[VI] Software Engineer"
  // In a real implementation, fetch(`https://api.translator.com/translate?text=${text}&target=${targetLang}`)

  return `[${targetLang.toUpperCase()}] ${text}`;
};
