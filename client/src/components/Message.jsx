/* src/components/Message.jsx */
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import styles from './Message.module.css';

function Message({ message }) {
  const { role, content, timestamp } = message;

  const roleClass = role === 'user' ? styles.user : styles.assistant;
  const senderLabel = role === 'user' ? 'You' : 'AI';
  const isAssistant = role === 'assistant';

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
              code({ inline, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || '');

                return !inline && match ? (
                  <SyntaxHighlighter
                    style={oneDark}
                    language={match[1]}
                    PreTag="div"
                    {...props}
                  >
                    {String(children).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                ) : (
                  <code className={styles.inlineCode} {...props}>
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
        content
      )}
    </div>
  );
}

export default Message;