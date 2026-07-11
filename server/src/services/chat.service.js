import { GoogleGenAI } from "@google/genai";
import Chat from "../models/Chat.js";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const getChatResponse = async (message) => {
  // Save user's message
  await Chat.create({
    role: "user",
    content: message,
  });

  // Ask Gemini
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: message,
  });

  const reply = response.text;

  // Save assistant's reply
  await Chat.create({
    role: "assistant",
    content: reply,
  });

  return reply;
};

const getChatHistory = async () => {
  return Chat.find().sort({ createdAt: 1 });
};

export default {
  getChatResponse,
  getChatHistory,
};