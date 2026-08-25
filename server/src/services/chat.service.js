import { GoogleGenAI } from "@google/genai";
import Chat from "../models/Chat.js";
import Conversation from "../models/Conversation.js";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// ======================================================
// Retry Helper
// ======================================================

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const withRetry = async (operation, maxRetries = 3) => {
  let lastError;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;

      const status = error?.status || error?.error?.code;

      const shouldRetry = status === 503 || status === 429;

      if (!shouldRetry || attempt === maxRetries) {
        throw error;
      }

      const delay = Math.pow(2, attempt - 1) * 1000;

      console.warn(
        `Gemini unavailable (Attempt ${attempt}/${maxRetries}). Retrying in ${delay}ms...`,
      );

      await sleep(delay);
    }
  }

  throw lastError;
};

// ======================================================
// Generate Conversation Title
// ======================================================

const generateConversationTitle = async (message) => {
  try {
    const response = await withRetry(() =>
      ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `
Generate a short conversation title (maximum 5 words).

Rules:
- Only return the title.
- No quotation marks.
- No punctuation.
- Maximum 5 words.

User message:
${message}
`,
      }),
    );

    return response.text.trim();
  } catch (error) {
    console.error("Title generation failed:", error.message);

    return message.split(" ").slice(0, 5).join(" ");
  }
};

// ======================================================
// Normal Chat
// ======================================================

const getChatResponse = async (message, conversationId) => {
  let conversation;

  if (conversationId) {
    conversation = await Conversation.findById(conversationId);
  }

  if (!conversation) {
    const title = await generateConversationTitle(message);

    conversation = await Conversation.create({
      title,
    });
  }

  await Chat.create({
    conversationId: conversation._id,
    role: "user",
    content: message,
  });

  const response = await withRetry(() =>
    ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
    }),
  );

  const reply = response.text;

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

// ======================================================
// Streaming Chat
// ======================================================

const streamChatResponse = async (message, conversationId) => {
  let conversation;

  if (conversationId) {
    conversation = await Conversation.findById(conversationId);
  }

  if (!conversation) {
    const title = await generateConversationTitle(message);

    conversation = await Conversation.create({
      title,
    });
  }

  // Save the new user message
  await Chat.create({
    conversationId: conversation._id,
    role: "user",
    content: message,
  });

  // Get the complete conversation history
  const messages = await Chat.find({
    conversationId: conversation._id,
  }).sort({
    createdAt: 1,
  });

  // Convert database messages into Gemini format
  const contents = messages.map((msg) => ({
    role: msg.role === "assistant" ? "model" : "user",
    parts: [
      {
        text: msg.content,
      },
    ],
  }));

  const stream = await withRetry(() =>
    ai.models.generateContentStream({
      model: "gemini-3.5-flash",
      contents,
    }),
  );

  return {
    stream,
    conversationId: conversation._id,
  };
};

// ======================================================
// Save Streamed Assistant Message
// ======================================================

const saveAssistantMessage = async (conversationId, reply) => {
  await Chat.create({
    conversationId,
    role: "assistant",
    content: reply,
  });
};

// ======================================================
// Conversation Messages
// ======================================================

const getConversationMessages = async (conversationId) => {
  return Chat.find({
    conversationId,
  }).sort({
    createdAt: 1,
  });
};

export default {
  getChatResponse,
  streamChatResponse,
  saveAssistantMessage,
  getConversationMessages,
};
