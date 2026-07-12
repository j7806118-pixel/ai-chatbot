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
//
const streamMessage = async (req, res) => {
  try {
    const { message } = req.body;

    const stream = await chatService.streamChatResponse(message);

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Transfer-Encoding", "chunked");
//old version -- 
  /*  for await (const chunk of stream) {
      const text = chunk.text;

      if (text) {
        res.write(text);
      }
    }*/

    for await (const chunk of stream) {
  console.log("Chunk received:", chunk);

  const text = chunk.text;

  console.log("Text:", text);

  if (text) {
    res.write(text);
  }
}

console.log("Streaming finished");

    res.end();
  } catch (error) {
    console.error(error);
    res.status(500).end();
  }
};
//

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

//new stream message
const streamMessageSSE = async (req, res) => {
  // We'll implement this next.
};

export default {
  sendMessage,
  streamMessage,
  streamMessageSSE,
  getChatHistory,
};
