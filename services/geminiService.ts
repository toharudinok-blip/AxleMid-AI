import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

let ai: GoogleGenAI | null = null;

const getAIClient = (): GoogleGenAI => {
  if (!ai) {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable is not set.");
    }
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

export const sendMessageToGemini = async (
  message: string,
  image?: { data: string; mimeType: string }
): Promise<string> => {
  try {
    const client = getAIClient();

    // Construct parts: Text + Optional Image
    const parts: any[] = [{ text: message }];
    
    if (image) {
      // Add image to the BEGINNING of the parts for better context in Gemini 2.5
      parts.unshift({
        inlineData: {
          mimeType: image.mimeType,
          data: image.data
        }
      });
    }

    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        role: "user",
        parts: parts
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        maxOutputTokens: 1000,
        // Enable Google Search for general knowledge queries
        tools: [{ googleSearch: {} }]
      },
    });

    return response.text || "Maaf, saya tidak dapat menghasilkan diagnosa saat ini.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};