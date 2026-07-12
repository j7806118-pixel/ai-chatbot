import { useState, useEffect } from "react";
import styles from "./ChatPage.module.css";

import Header from "../components/Header";
import MessageList from "../components/MessageList";
import MessageInput from "../components/MessageInput";

import Sidebar from "../components/sidebar/Sidebar";

import {
  sendMessage,
  getChatHistory,
} from "../services/chatApi";

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [conversations, setConversations] = useState([]);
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
        console.error(error);
      }
    };

    loadHistory();
  }, []);

  const handleSendMessage = async (messageText) => {
    const userMessage = {
      id: Date.now(),
      role: "user",
      content: messageText,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const result = await sendMessage(messageText, conversationId);

      if (!conversationId) {
        setConversationId(result.conversationId);

        setConversations((prev) => [
          {
            _id: result.conversationId,
            title: "New Chat",
          },
          ...prev,
        ]);
      }

      const assistantMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: result.reply,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: "Something went wrong. Please try again.",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setConversationId(null);
  };

  const handleSelectConversation = (id) => {
    setConversationId(id);

    // We'll load that conversation's messages in Sprint 8.4
    console.log("Selected:", id);
  };

  return (
    <div className={styles.chatPage}>
      <Sidebar
        conversations={conversations}
        currentConversationId={conversationId}
        onSelectConversation={handleSelectConversation}
        onNewChat={handleNewChat}
      />

      <div className={styles.chatArea}>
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
    </div>
  );
}

export default ChatPage;