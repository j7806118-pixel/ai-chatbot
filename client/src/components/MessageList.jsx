import { useRef, useEffect } from "react";
import styles from "./MessageList.module.css";
import Message from "./Message";

function MessageList({ messages, isTyping }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  if (messages.length === 0) {
    return (
      <div className={styles.welcomeScreen}>
        <h1 className={styles.welcomeTitle}>
          SuperNova AI
        </h1>

        <p className={styles.welcomeSubtitle}>
          How can I help you today?
        </p>

        <p className={styles.welcomeDescription}>
          Ask coding questions, debug errors,
          learn new technologies, generate code,
          or brainstorm your next project.
        </p>

        <div className={styles.suggestions}>
          <button>
            Explain JavaScript Closures
          </button>

          <button>
            Build a MERN Authentication
          </button>

          <button>
            Optimize my React Component
          </button>

          <button>
            Write SQL Queries
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.messageList}>
      {messages.map((message) => (
        <Message
          key={message.id}
          message={message}
        />
      ))}

     {isTyping && (
  <div className={styles.typingIndicator}>
    <span className={styles.aiName}>
      SuperNova AI
    </span>

    <div className={styles.typingBubble}>
      <span></span>
      <span></span>
      <span></span>
    </div>
  </div>
)} 
      <div ref={bottomRef} />
    </div>
  );
}

export default MessageList;