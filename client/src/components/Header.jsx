import { Menu } from "lucide-react";
import styles from "./Header.module.css";

function Header({ onMenuClick }) {
  return (
    <header className={styles.header}>

      <button
        className={styles.menuButton}
        onClick={onMenuClick}
        aria-label="Open sidebar"
      >
        <Menu size={22} />
      </button>

      <div>
        <h1 className={styles.title}>
          SuperNova AI
        </h1>

        <p className={styles.subtitle}>
          Powered by Gemini
        </p>
      </div>

      <div className={styles.status}>
        <span className={styles.dot}></span>
        Online
      </div>

    </header>
  );
}

export default Header;