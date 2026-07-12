import styles from "./Sidebar.module.css";

function Sidebar({
  conversations,
  currentConversationId,
  onSelectConversation,
  onNewChat,
}) {
  return (
    <aside className={styles.sidebar}>
      <button
        className={styles.newChat}
        onClick={onNewChat}
      >
        + New Chat
      </button>

      <div className={styles.list}>
        {conversations.map((conversation) => (
          <button
            key={conversation._id}
            className={`${styles.item} ${
              currentConversationId === conversation._id
                ? styles.active
                : ""
            }`}
            onClick={() =>
              onSelectConversation(conversation._id)
            }
          >
            💬 {conversation.title}
          </button>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;