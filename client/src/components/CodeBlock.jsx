import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import styles from "./CodeBlock.module.css";

function CodeBlock({ language, value }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span>{language || "text"}</span>

        <button
          className={styles.copyButton}
          onClick={handleCopy}
        >
          {copied ? "✅ Copied!" : "📋 Copy"}
        </button>
      </div>

      <SyntaxHighlighter
        language={language}
        style={oneDark}
        PreTag="div"
      >
        {value}
      </SyntaxHighlighter>
    </div>
  );
}

export default CodeBlock;