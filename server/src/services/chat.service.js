const getChatResponse = async (message) => {
  // Simulate a small delay like a real AI API
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return `🤖 Echo: ${message}`;
};

export default { getChatResponse };