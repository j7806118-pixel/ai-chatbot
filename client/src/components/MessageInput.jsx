/* src/components/MessageInput.jsx */

import { useState, useRef, useEffect } from "react";
import { SendHorizontal, Square } from "lucide-react";
import styles from "./MessageInput.module.css";

function MessageInput({
  onSend,
  onStop,
  disabled,
  isGenerating,
}) {
  const [inputValue, setInputValue] = useState("");
  const textareaRef = useRef(null);

  useEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [inputValue]);

  const handleSend = () => {
    if (disabled || !inputValue.trim()) return;

    onSend(inputValue);

    setInputValue("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e) => {
    if (
      e.key === "Enter" &&
      !e.shiftKey
    ) {
      e.preventDefault();

      if (isGenerating) {
        onStop();
      } else {
        handleSend();
      }
    }
  };

  return (
    <div className={styles.container}>
      <textarea
        ref={textareaRef}
        className={styles.input}
        value={inputValue}
        onChange={(e) =>
          setInputValue(e.target.value)
        }
        onKeyDown={handleKeyDown}
        placeholder="Type a message..."
        disabled={isGenerating}
        rows={1}
      />

    {isGenerating ? (
  <button
    className={styles.sendButton}
    onClick={onStop}
  >
    <Square size={18} fill="currentColor" />
  </button>
) : (
  <button
    className={styles.sendButton}
    onClick={handleSend}
    disabled={
      disabled ||
      !inputValue.trim()
    }
  >
    <SendHorizontal size={20} />
  </button>
)}
    </div>
  );
}

export default MessageInput;