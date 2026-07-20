import { Router } from "express";
import chatController from "../controllers/chat.controller.js";

const router = Router();

router.get(
  "/history/:id",
  chatController.getConversationMessages
);

router.post(
  "/stream",
  chatController.streamMessage
);

router.post(
  "/",
  chatController.sendMessage
);

export default router;