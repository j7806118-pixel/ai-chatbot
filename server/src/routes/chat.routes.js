import { Router } from "express";
import chatController from "../controllers/chat.controller.js";
const router = Router();

router.post("/chat/stream-sse", chatController.streamMessageSSE);

router.get("/chat/history", chatController.getChatHistory);

router.post("/chat", chatController.sendMessage);

// NEW
router.post("/chat/stream", chatController.streamMessage);

export default router;