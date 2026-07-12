import Conversation from "../models/Conversation.js";

const createConversation = async () => {
  return Conversation.create({
    title: "New Chat",
  });
};

const getConversations = async () => {
  return Conversation.find().sort({ updatedAt: -1 });
};

const renameConversation = async (id, title) => {
  return Conversation.findByIdAndUpdate(
    id,
    { title },
    { new: true }
  );
};

const deleteConversation = async (id) => {
  return Conversation.findByIdAndDelete(id);
};

export default {
  createConversation,
  getConversations,
  renameConversation,
  deleteConversation,
}; 