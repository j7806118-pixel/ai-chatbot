import styles from './Header.module.css';

function Header({ onNewChat }) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Chat</h1>
      <button className={styles.newChatButton} onClick={onNewChat}>
        New Chat
      </button>
    </header>
  );
}

export default Header;