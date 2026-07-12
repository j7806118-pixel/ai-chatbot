const API_URL = "http://localhost:5000/api/chat";

// Normal chat
export const sendMessage = async (
  message,
  conversationId = null
) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      conversationId,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to send message");
  }

  return await response.json();
};

// Streaming (we'll update later)
export const streamMessage = async (message, onChunk) => {
  const response = await fetch(`${API_URL}/stream`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    throw new Error("Failed to stream message");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  let fullText = "";

  while (true) {
    const { done, value } = await reader.read();

    if (done) break;

    const chunk = decoder.decode(value, {
      stream: true,
    });

    fullText += chunk;

    onChunk(fullText);
  }

  return fullText;
};

export const getChatHistory = async () => {
  const response = await fetch(`${API_URL}/history`);

  if (!response.ok) {
    throw new Error("Failed to load chat history");
  }

  return response.json();
};  