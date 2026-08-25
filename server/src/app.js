import express from "express";
import cors from "cors";

import chatRouter from "./routes/chat.routes.js";
import conversationRouter from "./routes/conversation.routes.js";

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "https://ai-chatbot-nine-wheat-25.vercel.app",
];

app.use(
  cors({
    origin(origin, callback) {
      // Allow server-to-server requests and tools like Postman
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      callback(new Error("Not allowed by CORS"));
    },

    exposedHeaders: [
      "x-conversation-id",
    ],
  })
);

app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "🚀 Welcome to the SuperNova AI API",
  });
});

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "SuperNova AI API",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use("/api/chat", chatRouter);
app.use("/api/conversations", conversationRouter);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found",
  });
});

export default app;