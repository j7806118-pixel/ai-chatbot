import chatService from "../services/chat.service.js";

const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;

    console.log("📨 User:", message);

    const reply = await chatService.getChatResponse(message);

    res.status(200).json({ reply });
  } catch (error) {
    console.error("❌ Gemini Error:");
    console.error(error);

    res.status(500).json({
      error: error.message,
    });
  }
};

const getChatHistory = async (req, res) => {
  try {
    const messages = await chatService.getChatHistory();
    res.json(messages);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: error.message,
    });
  }
};

export default {
  sendMessage,
  getChatHistory,
};