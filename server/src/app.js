import express from "express";
import cors from "cors";

import chatRouter from "./routes/chat.routes.js";
import conversationRouter from "./routes/conversation.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "ok",
  });
});

app.use("/api/chat", chatRouter);
app.use("/api/conversations", conversationRouter);

export default app;