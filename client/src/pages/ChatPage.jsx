import { useState, useEffect } from "react";
import styles from "./ChatPage.module.css";
import Header from "../components/Header";
import MessageList from "../components/MessageList";
import MessageInput from "../components/MessageInput";
import {
  streamMessage,
  getChatHistory,
} from "../services/chatApi";

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const history = await getChatHistory();

        const formattedHistory = history.map((message) => ({
          id: message._id,
          role: message.role,
          content: message.content,
          timestamp: new Date(message.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        }));

        setMessages(formattedHistory);
      } catch (error) {
        console.error("Failed to load chat history:", error);
      }
    };

    loadHistory();
  }, []);

  const handleSendMessage = async (messageText) => {
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    // User message
    const userMessage = {
      id: Date.now(),
      role: "user",
      content: messageText,
      timestamp: now,
    };

    // Empty assistant message
    const assistantId = Date.now() + 1;

    const assistantMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
      timestamp: now,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      assistantMessage,
    ]);

    setIsLoading(true);

    try {
      await streamMessage(messageText, (partialText) => {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantId
              ? {
                  ...msg,
                  content: partialText,
                }
              : msg
          )
        );
      });
    } catch (error) {
      console.error(error);

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantId
            ? {
                ...msg,
                content: "❌ Something went wrong. Please try again.",
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
  };

  return (
    <div className={styles.chatPage}>
      <Header onNewChat={handleNewChat} />

      <MessageList
        messages={messages}
        isTyping={isLoading}
      />

      <MessageInput
        onSend={handleSendMessage}
        disabled={isLoading}
      />
    </div>
  );
}

export default ChatPage;