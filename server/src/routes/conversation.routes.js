import { Router } from "express";
import conversationController from "../controllers/conversation.controller.js";

const router = Router();

router.get("/", conversationController.getConversations);

router.post("/", conversationController.createConversation);

//  NEW
router.patch("/:id", conversationController.renameConversation);

router.delete("/:id", conversationController.deleteConversation);

export default router;