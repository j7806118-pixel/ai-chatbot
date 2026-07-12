import { GoogleGenAI } from "@google/genai";
import Chat from "../models/Chat.js";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Existing function (keep it for now)
const getChatResponse = async (message) => {
  await Chat.create({
    role: "user",
    content: message,
  });

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: message,
  });

  const reply = response.text;

  await Chat.create({
    role: "assistant",
    content: reply,
  });

  return reply;
};

// ⭐ NEW
const streamChatResponse = async (message) => {
  return ai.models.generateContentStream({
    model: "gemini-3.5-flash",
    contents: message,
  });
};

const getChatHistory = async () => {
  return Chat.find().sort({ createdAt: 1 });
};

export default {
  getChatResponse,
  streamChatResponse,
  getChatHistory,
};