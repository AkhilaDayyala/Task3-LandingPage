import { GoogleGenAI, Type } from "@google/genai";
import { BriefResponse } from "../types";

export const generateCreativeBrief = async (projectName: string, description: string): Promise<BriefResponse> => {
  // Initialize the AI client using the API key from environment variables directly
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a creative brand strategy for a project named "${projectName}" with the following description: "${description}".`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          tagline: { type: Type.STRING },
          strategy: { type: Type.STRING },
          colorPalette: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Hex codes for a recommended color palette"
          },
          keywords: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          }
        },
        required: ["tagline", "strategy", "colorPalette", "keywords"]
      }
    }
  });

  try {
    // response.text is a property that returns the generated string
    const data = JSON.parse(response.text || '{}');
    return data as BriefResponse;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Creative strategy generation failed.");
  }
};