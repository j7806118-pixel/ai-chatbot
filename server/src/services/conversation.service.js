import Conversation from "../models/Conversation.js";
import Chat from "../models/Chat.js";

const getConversations = async () => {
  return Conversation.find().sort({
    updatedAt: -1,
  });
};

const createConversation = async () => {
  return Conversation.create({
    title: "New Chat",
  });
};

// ⭐ NEW
const renameConversation = async (id, title) => {
  return Conversation.findByIdAndUpdate(
    id,
    {
      title,
    },
    {
      new: true,
    }
  );
};

const deleteConversation = async (id) => {
  await Chat.deleteMany({
    conversationId: id,
  });

  await Conversation.findByIdAndDelete(id);
};

export default {
  getConversations,
  createConversation,
  renameConversation,
  deleteConversation,
}; 