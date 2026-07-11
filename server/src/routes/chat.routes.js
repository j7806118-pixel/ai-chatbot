import { Router } from "express";
import chatController from "../controllers/chat.controller.js";

const router = Router();

router.get("/chat/history", chatController.getChatHistory);

router.post("/chat", chatController.sendMessage);

export default router; 