const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const CHAT_API = `${API_BASE}/api/chat`;
const CONVERSATION_API = `${API_BASE}/api/conversations`;

// ---------------- Abort Controller ----------------

let abortController = null;

// ---------------- STREAM CHAT ----------------

export const streamMessage = async (message, conversationId, onChunk) => {
  // Cancel any previous request
  if (abortController) {
    abortController.abort();
  }

  abortController = new AbortController();

  const response = await fetch(`${CHAT_API}/stream`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    signal: abortController.signal,
    body: JSON.stringify({
      message,
      conversationId,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to stream");
  }
  //---------------------------new change--------------//
  console.log("All response headers:");

  for (const [key, value] of response.headers.entries()) {
    console.log(key, ":", value);
  }

  const newConversationId = response.headers.get("x-conversation-id");

  console.log("Conversation ID from server:", newConversationId);

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  let fullText = "";

  while (true) {
    const { done, value } = await reader.read();

    if (done) break;

    fullText += decoder.decode(value, {
      stream: true,
    });

    onChunk(fullText);
  }

  abortController = null;

  return {
    reply: fullText,
    conversationId: newConversationId,
  };
};

// ---------------- STOP STREAM ----------------

export const stopStreaming = () => {
  if (abortController) {
    abortController.abort();
    abortController = null;
  }
};

// ---------------- LOAD CONVERSATIONS ----------------

export const getConversations = async () => {
  const response = await fetch(CONVERSATION_API);

  if (!response.ok) {
    throw new Error("Failed to load conversations");
  }

  return response.json();
};

// ---------------- LOAD MESSAGES ----------------

export const getConversationMessages = async (conversationId) => {
  const response = await fetch(`${CHAT_API}/history/${conversationId}`);

  if (!response.ok) {
    throw new Error("Failed to load messages");
  }

  return response.json();
};

// ---------------- RENAME ----------------

export const renameConversation = async (id, title) => {
  const response = await fetch(`${CONVERSATION_API}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
    }),
  });

  if (!response.ok) {
    throw new Error("Rename failed");
  }

  return response.json();
};

// ---------------- DELETE ----------------

export const deleteConversation = async (id) => {
  const response = await fetch(`${CONVERSATION_API}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Delete failed");
  }

  return response.json();
};
