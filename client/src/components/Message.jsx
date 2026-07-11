/* src/components/Message.jsx */
import styles from './Message.module.css';

function Message({ message }) {
  const { role, content, timestamp } = message;

  const roleClass = role === 'user' ? styles.user : styles.assistant;
  const senderLabel = role === 'user' ? 'You' : 'AI';

  return (
    <div className={`${styles.message} ${roleClass}`}>
      <div className={styles.meta}>
        <span className={styles.sender}>{senderLabel}</span>
        <span className={styles.timestamp}>{timestamp}</span>
      </div>
      {content}
    </div>
  );
}

export default Message;