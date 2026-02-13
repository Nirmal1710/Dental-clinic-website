
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getDailyQuote = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: 'Generate a short, inspiring unique quote for a dental clinic website. Keep it under 15 words. Just the quote.',
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });
    return response.text || "Your smile is our greatest priority.";
  } catch (error) {
    console.error("Error fetching quote:", error);
    return "Where science meets the art of a perfect smile.";
  }
};
