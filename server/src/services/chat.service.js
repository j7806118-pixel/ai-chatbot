import { GoogleGenAI } from "@google/genai";
import Chat from "../models/Chat.js";
import Conversation from "../models/Conversation.js";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Send a normal (non-streaming) message
const getChatResponse = async (message, conversationId) => {
  let conversation;

  if (conversationId) {
    conversation = await Conversation.findById(conversationId);
  }

  if (!conversation) {
    conversation = await Conversation.create({
      title: "New Chat",
    });
  }

  // Save user's message
  await Chat.create({
    conversationId: conversation._id,
    role: "user",
    content: message,
  });

  // Gemini response
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: message,
  });

  const reply = response.text;

  // Save assistant's reply
  await Chat.create({
    conversationId: conversation._id,
    role: "assistant",
    content: reply,
  });

  return {
    reply,
    conversationId: conversation._id,
  };
};

// Existing streaming (we'll update this later)
const streamChatResponse = async (message) => {
  return ai.models.generateContentStream({
    model: "gemini-3.5-flash",
    contents: message,
  });
};

// Chat history (temporary)
const getChatHistory = async () => {
  return Chat.find().sort({ createdAt: 1 });
};

export default {
  getChatResponse,
  streamChatResponse,
  getChatHistory,
};