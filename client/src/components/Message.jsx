/* src/components/Message.jsx */

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import CodeBlock from "./CodeBlock";

import styles from "./Message.module.css";

function Message({ message }) {
  const { role, content, timestamp } = message;

  const roleClass =
    role === "user"
      ? styles.user
      : styles.assistant;

  return (
    <div className={`${styles.message} ${roleClass}`}>
      <div className={styles.meta}>
        {role === "user" && (
          <span className={styles.sender}>
            You
          </span>
        )}

        <span className={styles.timestamp}>
          {timestamp}
        </span>
      </div>

      {role === "assistant" ? (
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

                const isInline =
                  !className &&
                  !value.includes("\n");

                if (isInline) {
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
      ) : (
        <p>{content}</p>
      )}
    </div>
  );
}

export default Message;