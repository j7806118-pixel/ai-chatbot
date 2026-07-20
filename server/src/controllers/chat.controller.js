import chatService from "../services/chat.service.js";

const sendMessage = async (req, res) => {
  try {
    const { message, conversationId } = req.body;

    const result =
      await chatService.getChatResponse(
        message,
        conversationId
      );

    res.json(result);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message,
    });
  }
};

// ---------------- STREAM ----------------

const streamMessage = async (req, res) => {
  try {
    const { message, conversationId } = req.body;

    const {
      stream,
      conversationId: id,
    } = await chatService.streamChatResponse(
      message,
      conversationId
    );

    res.setHeader(
      "Content-Type",
      "text/plain; charset=utf-8"
    );

    res.setHeader(
      "Transfer-Encoding",
      "chunked"
    );

    // Send conversation id back
    res.setHeader(
      "x-conversation-id",
      id.toString()
    );

    let fullReply = "";

    for await (const chunk of stream) {
      const text = chunk.text;

      if (text) {
        fullReply += text;
        res.write(text);
      }
    }

    await chatService.saveAssistantMessage(
      id,
      fullReply
    );

    res.end();
  } catch (error) {
    console.error(error);
    res.status(500).end();
  }
};

// ---------------- HISTORY ----------------

const getConversationMessages = async (
  req,
  res
) => {
  try {
    const messages =
      await chatService.getConversationMessages(
        req.params.id
      );

    res.json(messages);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message,
    });
  }
};

const streamMessageSSE = async (
  req,
  res
) => {};

export default {
  sendMessage,
  streamMessage,
  streamMessageSSE,
  getConversationMessages,
};