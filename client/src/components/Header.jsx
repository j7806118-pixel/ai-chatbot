import { Menu } from "lucide-react";
import styles from "./Header.module.css";

function Header({ onMenuClick }) {
  return (
    <header className={styles.header}>
      <button
        className={styles.menuButton}
        onClick={onMenuClick}
      >
        <Menu size={24} />
      </button>

      <div className={styles.brand}>
        <h1 className={styles.title}>
          SuperNova AI
        </h1>

        <p className={styles.subtitle}>
          Powered by Gemini
        </p>
      </div>

      <div className={styles.status}>
        <span className={styles.dot}></span>
        <span>Online</span>
      </div>
    </header>
  );
}

export default Header;