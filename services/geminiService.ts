import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGeminiAnalysis = async (score: number, items: string[]): Promise<{ title: string; description: string }> => {
  try {
    const itemStr = items.join(', ');
    const prompt = `
      The user played a game called "Peel Rush" where they had to unwrap/peel items by tapping rapidly.
      Time limit: 15 seconds.
      Score (items unwrapped): ${score}.
      Items unwrapped: ${itemStr}.

      Based on this performance, give them a short, funny "Unwrapper Title" and a one-sentence witty personality description.
      
      Return ONLY a JSON object with this structure (no markdown, no code blocks):
      {
        "title": "The Title Here",
        "description": "The description here."
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      title: "The Mystery Peeler",
      description: "You peeled so fast (or slow) that the AI got confused!"
    };
  }
};