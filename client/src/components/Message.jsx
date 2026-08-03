/* src/components/Message.jsx */

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import CodeBlock from "./CodeBlock";

import styles from "./Message.module.css";

function Message({ message }) {
  const { role, content, timestamp } = message;

  const isUser = role === "user";

  return (
    <div
      className={`${styles.message} ${
        isUser
          ? styles.user
          : styles.assistant
      }`}
    >
      <div className={styles.meta}>
        <div>
          <div className={styles.sender}>
            {isUser ? "You" : "SuperNova AI"}
          </div>

          <div className={styles.timestamp}>
            {timestamp}
          </div>
        </div>
      </div>

      {isUser ? (
        <p>{content}</p>
      ) : (
        <div className={styles.markdown}>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              code(props) {
                const {
                  className,
                  children,
                } = props;

                const match =
                  /language-(\w+)/.exec(
                    className || ""
                  );

                const value = String(children).replace(
                  /\n$/,
                  ""
                );

                const inline =
                  !className &&
                  !value.includes("\n");

                if (inline) {
                  return (
                    <code
                      className={styles.inlineCode}
                    >
                      {children}
                    </code>
                  );
                }

                return (
                  <CodeBlock
                    language={
                      match
                        ? match[1]
                        : "text"
                    }
                    value={value}
                  />
                );
              },
            }}
          >
            {content}
          </ReactMarkdown>
        </div>
      )}
    </div>
  );
}

export default Message;