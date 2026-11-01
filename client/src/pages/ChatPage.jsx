import { useState, useEffect } from "react";
import styles from "./ChatPage.module.css";

import Header from "../components/Header";
import Sidebar from "../components/sidebar/Sidebar";
import MessageList from "../components/MessageList";
import MessageInput from "../components/MessageInput";

import {
  streamMessage,
  stopStreaming,
  getConversations,
  getConversationMessages,
  renameConversation,
  deleteConversation,
} from "../services/chatApi";

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const loadConversations = async () => {
    try {
      const data = await getConversations();
      setConversations(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversation = async (id) => {
    try {
      const history = await getConversationMessages(id);

      const formatted = history.map((message) => ({
        id: message._id,
        role: message.role,
        content: message.content,
        timestamp: new Date(message.createdAt).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      }));

      setConversationId(id);
      setMessages(formatted);
      setIsSidebarOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSendMessage = async (messageText) => {
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: messageText,
      timestamp: now,
    };

    const assistantId = Date.now() + 1;

    const assistantMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
      timestamp: now,
      streaming: true,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);

    setIsLoading(true);

    try {
      const result = await streamMessage(
        messageText,
        conversationId,
        (text) => {
          setMessages((prev) =>
            prev.map((message) =>
              message.id === assistantId
                ? {
                    ...message,
                    content: text,
                  }
                : message,
            ),
          );
        },
      );

      setMessages((prev) =>
        prev.map((message) =>
          message.id === assistantId
            ? {
                ...message,
                streaming: false,
              }
            : message,
        ),
      );

      if (!conversationId && result.conversationId) {
        setConversationId(result.conversationId);
      }

      await loadConversations();
    } catch (error) {
      // Ignore abort errors
      if (error.name !== "AbortError") {
        console.error(error);

        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantId
              ? {
                  ...message,
                  content: "Something went wrong.",
                  streaming: false,
                }
              : message,
          ),
        );
      } else {
        // User stopped generation
        setMessages((prev) =>
          prev.map((message) =>
            message.id === assistantId
              ? {
                  ...message,
                  streaming: false,
                }
              : message,
          ),
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleStopGenerating = () => {
    stopStreaming();
    setIsLoading(false);
  };

  const handleNewChat = () => {
    setConversationId(null);
    setMessages([]);
    setIsSidebarOpen(false);
  };

  const handleRenameConversation = async (id, title) => {
    try {
      await renameConversation(id, title);

      setConversations((prev) =>
        prev.map((conversation) =>
          conversation._id === id
            ? {
                ...conversation,
                title,
              }
            : conversation,
        ),
      );
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteConversation = async (id) => {
    if (!window.confirm("Delete this conversation?")) return;

    try {
      await deleteConversation(id);

      setConversations((prev) =>
        prev.filter((conversation) => conversation._id !== id),
      );

      if (conversationId === id) {
        setConversationId(null);
        setMessages([]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className={styles.chatPage}>
      <Sidebar
        conversations={conversations}
        currentConversationId={conversationId}
        onSelectConversation={loadConversation}
        onNewChat={handleNewChat}
        onRenameConversation={handleRenameConversation}
        onDeleteConversation={handleDeleteConversation}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className={styles.chatArea}>
        <Header onMenuClick={() => setIsSidebarOpen(true)} />

        <MessageList messages={messages} isTyping={isLoading} onSendSuggestion={handleSendMessage} />

        <MessageInput
          onSend={handleSendMessage} onSendSuggestion={handleSendMessage}
          onStop={handleStopGenerating}
          disabled={false}
          isGenerating={isLoading}
        />
      </div>
    </div>
  );
}

export default ChatPage;
