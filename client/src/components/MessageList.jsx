/* src/components/MessageList.jsx */
import { useRef, useEffect } from 'react';
import styles from './MessageList.module.css';
import Message from './Message';

function MessageList({ messages, isTyping }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (messages.length === 0) {
    return (
      <div className={styles.welcomeScreen}>
        <h1 className={styles.welcomeTitle}>🤖 AI Chatbot</h1>
        <p className={styles.welcomeSubtitle}>Ask me anything.</p>
        <p className={styles.welcomeDescription}>
          I can help with coding, debugging, learning, and general questions.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.messageList}>
      {messages.map((message) => (
        <Message key={message.id} message={message} />
      ))}
      {isTyping && (
        <div className={styles.typingIndicator}>🤖 AI is typing...</div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}

export default MessageList;