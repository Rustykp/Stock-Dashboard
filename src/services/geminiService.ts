import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function getAIAnalysis(ticker: string, companyName: string) {
  if (!API_KEY) {
    return {
      bullCase: "AI Analysis unavailable: GEMINI_API_KEY not configured.",
      bearCase: "AI Analysis unavailable: GEMINI_API_KEY not configured.",
      catalysts: ["Missing API Key"]
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `
        Perform a high-level institutional investment analysis for ${companyName} (${ticker}).
        Provide the following in a structured JSON format:
        1. bullCase: A concise 2-sentence summary of the primary investment thesis/bull case.
        2. bearCase: A concise 2-sentence summary of the primary risks/bear case.
        3. catalysts: A list of 3 specific upcoming catalysts or growth drivers.

        Format the response as a valid JSON object.
      `,
    });

    const text = response.text;
    
    // Extract JSON from text (in case model wraps it in markdown)
    const jsonMatch = text?.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    throw new Error("Failed to parse AI response");
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      bullCase: "Error generating bull case analysis.",
      bearCase: "Error generating bear case analysis.",
      catalysts: ["Error fetching catalysts"]
    };
  }
}
