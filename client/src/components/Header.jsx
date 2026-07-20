import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div>
        <h1 className={styles.title}>
          SuperNova AI
        </h1>

        <p className={styles.subtitle}>
          Powered by Gemini
        </p>
      </div>
    </header>
  );
}

export default Header;