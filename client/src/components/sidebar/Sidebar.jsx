import { useState } from "react";
import {
  Plus,
  MessageSquare,
  Pencil,
  Trash2,
  User,
} from "lucide-react";

import styles from "./Sidebar.module.css";

function Sidebar({
  conversations,
  currentConversationId,
  onSelectConversation,
  onNewChat,
  onRenameConversation,
  onDeleteConversation,
  isOpen,
  onClose,
}) {
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState("");

  const startEditing = (conversation) => {
    setEditingId(conversation._id);
    setTitle(conversation.title);
  };

  const finishEditing = async () => {
    if (!editingId) return;

    if (title.trim()) {
      await onRenameConversation(editingId, title.trim());
    }

    setEditingId(null);
    setTitle("");
  };

  return (
    <>
      {isOpen && (
        <div
          className={styles.overlay}
          onClick={onClose}
        />
      )}

      <aside
        className={`${styles.sidebar} ${
          isOpen ? styles.open : ""
        }`}
      >
        {/* Logo */}

        <div className={styles.logo}>
          <h2>SuperNova AI</h2>
        </div>

        {/* New Chat */}

        <button
          className={styles.newChat}
          onClick={onNewChat}
        >
          <Plus size={18} />
          <span>New Chat</span>
        </button>

        {/* Conversation List */}

        <div className={styles.list}>
          {conversations.map((conversation) => (
            <div
              key={conversation._id}
              className={`${styles.item} ${
                currentConversationId === conversation._id
                  ? styles.active
                  : ""
              }`}
            >
              {editingId === conversation._id ? (
                <input
                  className={styles.input}
                  value={title}
                  autoFocus
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  onBlur={finishEditing}
                  onKeyDown={(e) => {
                    if (e.key === "Enter")
                      finishEditing();

                    if (e.key === "Escape") {
                      setEditingId(null);
                      setTitle("");
                    }
                  }}
                />
              ) : (
                <>
                  <button
                    className={styles.chatButton}
                    onClick={() =>
                      onSelectConversation(
                        conversation._id
                      )
                    }
                  >
                    <MessageSquare size={16} />

                    <span>
                      {conversation.title}
                    </span>
                  </button>

                  <div className={styles.actions}>
                    <button
                      className={styles.iconButton}
                      onClick={() =>
                        startEditing(conversation)
                      }
                    >
                      <Pencil size={14} />
                    </button>

                    <button
                      className={styles.iconButton}
                      onClick={() =>
                        onDeleteConversation(
                          conversation._id
                        )
                      }
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}

        <div className={styles.footer}>
          <User size={18} />
          <span>Guest User</span>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;