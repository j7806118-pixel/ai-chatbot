import chatService from '../services/chat.service.js';

const sendMessage = async (req, res, next) => {
  try {
    const { message } = req.body;

    const reply = await chatService.getChatResponse(message);

    res.status(200).json({ reply });
  } catch (error) {
    next(error);
  }
};

export default { sendMessage };