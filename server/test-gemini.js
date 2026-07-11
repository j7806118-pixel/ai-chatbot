import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

console.log("Testing Gemini...");

try {
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: "Say hello in one sentence.",
  });

  console.log(response.text);
} catch (err) {
  console.error(err);
}