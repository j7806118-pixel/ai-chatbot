/* src/components/MessageInput.jsx */
import { useState } from 'react';
import styles from './MessageInput.module.css';

function MessageInput({ onSend, disabled }) {
  const [inputValue, setInputValue] = useState('');

  const handleSend = () => {
    if (disabled || !inputValue.trim()) return;
    onSend(inputValue);
    setInputValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className={styles.container}>
      <input
        className={styles.input}
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a message..."
        disabled={disabled}
      />
      <button
        className={styles.sendButton}
        onClick={handleSend}
        disabled={disabled || !inputValue.trim()}
      >
        Send
      </button>
    </div>
  );
}

export default MessageInput;