/* src/components/Message.jsx */
import styles from './Message.module.css';

function Message({ message }) {
  const { role, content } = message;

  const roleClass = role === 'user' ? styles.user : styles.assistant;

  return (
    <div className={`${styles.message} ${roleClass}`}>
      {content}
    </div>
  );
}

export default Message;