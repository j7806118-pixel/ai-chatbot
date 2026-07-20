import conversationService from "../services/conversation.service.js";

const getConversations = async (req, res) => {
  try {
    const conversations =
      await conversationService.getConversations();

    res.json(conversations);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

const createConversation = async (req, res) => {
  try {
    const conversation =
      await conversationService.createConversation();

    res.status(201).json(conversation);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

// ⭐ NEW
const renameConversation = async (req, res) => {
  try {
    const conversation =
      await conversationService.renameConversation(
        req.params.id,
        req.body.title
      );

    res.json(conversation);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

const deleteConversation = async (req, res) => {
  try {
    await conversationService.deleteConversation(
      req.params.id
    );

    res.json({
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

export default {
  getConversations,
  createConversation,
  renameConversation,
  deleteConversation,
};