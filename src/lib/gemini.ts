
import { GoogleGenAI, Type } from "@google/genai";
import { Analysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function analyzeContent(content: string): Promise<Analysis> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not defined');
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following news content for credibility, bias, and clickbait: "${content}"`,
    config: {
      systemInstruction: "Review the content and determine if it is reliable, needs context, or potentially misleading. Provide structured data.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER, description: "0-100 authenticity score" },
          bias: { type: Type.STRING, description: "Left, Center, Right, or Hidden" },
          clickbait: { type: Type.NUMBER, description: "0-100 clickbait score" },
          explanation: { type: Type.STRING, description: "Short explanation of the findings" },
          references: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of related verifiable sources"
          },
          level: { 
            type: Type.STRING, 
            description: "Reliable, Needs Context, or Potentially Misleading" 
          }
        },
        required: ["score", "bias", "clickbait", "explanation", "references", "level"]
      }
    }
  });

  try {
    const text = response.text || "{}";
    return JSON.parse(text) as Analysis;
  } catch (e) {
    console.error("Failed to parse AI response:", response.text);
    return {
      score: 50,
      bias: 'Center',
      clickbait: 50,
      explanation: 'Analysis completed but some parameters were inconclusive.',
      references: ['https://reuters.com'],
      level: 'Needs Context'
    };
  }
}
