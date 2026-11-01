import { useRef, useEffect } from "react";
import styles from "./MessageList.module.css";
import Message from "./Message";
import { Code, Cpu, Database, Sparkles } from "lucide-react";

function MessageList({ messages, isTyping, onSendSuggestion }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  if (messages.length === 0) {
    return (
      <div className={styles.welcomeScreen}>
        <h1 className={styles.welcomeTitle}>SuperNova AI</h1>
        <p className={styles.welcomeSubtitle}>How can I help you today?</p>
        <p className={styles.welcomeDescription}>
          Ask coding questions, debug errors, learn new technologies, generate code, or brainstorm your next project.
        </p>
        <div className={styles.suggestions}>
          <button onClick={() => onSendSuggestion("Explain JavaScript Closures")}>
            <div className={styles.suggestionIcon}><Code size={18} /></div>
            <span>Explain JavaScript Closures</span>
          </button>
          <button onClick={() => onSendSuggestion("Build a MERN Authentication")}>
            <div className={styles.suggestionIcon}><Database size={18} /></div>
            <span>Build a MERN Authentication</span>
          </button>
          <button onClick={() => onSendSuggestion("Optimize my React Component")}>
            <div className={styles.suggestionIcon}><Sparkles size={18} /></div>
            <span>Optimize my React Component</span>
          </button>
          <button onClick={() => onSendSuggestion("Write SQL Queries")}>
            <div className={styles.suggestionIcon}><Cpu size={18} /></div>
            <span>Write SQL Queries</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.messageList}>
      <div className={styles.messageWrapper}>
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
        {isTyping && (
          <div className={styles.typingIndicator}>
            <span className={styles.aiName}>SuperNova AI</span>
            <div className={styles.typingBubble}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

export default MessageList;