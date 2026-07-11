/* src/components/Message.jsx */

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CodeBlock from "./CodeBlock";
import styles from "./Message.module.css";

function Message({ message }) {
  const { role, content, timestamp } = message;

  const roleClass = role === "user" ? styles.user : styles.assistant;
  const senderLabel = role === "user" ? "You" : "AI";
  const isAssistant = role === "assistant";

  return (
    <div className={`${styles.message} ${roleClass}`}>
      <div className={styles.meta}>
        <span className={styles.sender}>{senderLabel}</span>
        <span className={styles.timestamp}>{timestamp}</span>
      </div>

      {isAssistant ? (
        <div className={styles.markdown}>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              code({ inline, className, children }) {
                const match = /language-(\w+)/.exec(className || "");

                if (!inline) {
                  return (
                    <CodeBlock
                      language={match ? match[1] : "text"}
                      value={String(children).replace(/\n$/, "")}
                    />
                  );
                }

                return (
                  <code className={styles.inlineCode}>
                    {children}
                  </code>
                );
              },
            }}
          >
            {content}
          </ReactMarkdown>
        </div>
      ) : (
        <p>{content}</p>
      )}
    </div>
  );
}

export default Message;