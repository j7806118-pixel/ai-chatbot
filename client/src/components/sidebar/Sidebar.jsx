import { useState } from "react";
import logoImg from "../../assets/supernova-logo-vibrant.png";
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
          <img src={logoImg} alt="SuperNova AI Logo" className={styles.logoImg} />
          <span className={styles.logoText}>SuperNova</span>
          <span className={styles.logoBadge}>AI</span>
        </div>

        {/* New Chat */}

        <button
          className={styles.newChat}
          onClick={onNewChat}
        >
          <Plus size={18} strokeWidth={2.5} />
          <span>New Chat</span>
        </button>

        {/* Conversation List Header */}
        <div className={styles.sectionHeader}>
          <span>Recent Conversations</span>
        </div>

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
                    <MessageSquare size={15} />

                    <span className={styles.chatTitle}>
                      {conversation.title}
                    </span>
                  </button>

                  <div className={styles.actions}>
                    <button
                      className={styles.iconButton}
                      title="Rename"
                      onClick={() =>
                        startEditing(conversation)
                      }
                    >
                      <Pencil size={13} />
                    </button>

                    <button
                      className={styles.iconButton}
                      title="Delete"
                      onClick={() =>
                        onDeleteConversation(
                          conversation._id
                        )
                      }
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}

        <div className={styles.footer}>
          <div className={styles.userAvatar}>
            <User size={16} />
          </div>
          <div className={styles.userInfo}>
            <span className={styles.userName}>Guest User</span>
            <span className={styles.userPlan}>Free Workspace</span>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;