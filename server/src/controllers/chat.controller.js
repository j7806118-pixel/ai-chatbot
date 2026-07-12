import chatService from "../services/chat.service.js";

const sendMessage = async (req, res) => {
  try {
    const { message, conversationId } = req.body;

    console.log("📨 User:", message);

    const result = await chatService.getChatResponse(
      message,
      conversationId
    );

    res.status(200).json(result);
  } catch (error) {
    console.error("❌ Gemini Error:");
    console.error(error);

    res.status(500).json({
      error: error.message,
    });
  }
};

// Existing streaming endpoint
const streamMessage = async (req, res) => {
  try {
    const { message } = req.body;

    const stream = await chatService.streamChatResponse(message);

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Transfer-Encoding", "chunked");

    for await (const chunk of stream) {
      const text = chunk.text;

      if (text) {
        res.write(text);
      }
    }

    res.end();
  } catch (error) {
    console.error(error);
    res.status(500).end();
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

const streamMessageSSE = async (req, res) => {
  // We'll implement this later
};

export default {
  sendMessage,
  streamMessage,
  streamMessageSSE,
  getChatHistory,
};