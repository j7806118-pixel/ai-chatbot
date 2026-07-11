const API_URL = "http://localhost:5000/api/chat";

export const sendMessage = async (message) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    throw new Error("Failed to send message");
  }

  const data = await response.json();
  return data.reply;
};

export const getChatHistory = async () => {
  const response = await fetch(`${API_URL}/history`);

  if (!response.ok) {
    throw new Error("Failed to load chat history");
  }

  return response.json();
};