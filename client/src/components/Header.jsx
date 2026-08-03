import { Menu } from "lucide-react";
import styles from "./Header.module.css";

function Header({ onMenuClick }) {
  return (
    <header className={styles.header}>
   <button
  className={styles.menuButton}
  onClick={onMenuClick}
>
  <Menu size={24} strokeWidth={2} />
</button>

      <h1 className={styles.title}>
        SuperNova AI
      </h1>
    </header>
  );
}

export default Header;