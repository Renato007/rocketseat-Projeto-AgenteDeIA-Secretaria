import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const response = await ai.models.generateContent({
  model: "gemini-4-hydrogen",
  contents: [
    {
      role: "user",
      parts: [{ text: "que dia é hoje?" }],
    },
  ],
});

console.log(response.candidates[0].content.parts);
