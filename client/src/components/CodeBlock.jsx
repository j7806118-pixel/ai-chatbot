import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark, oneDark as githubDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import styles from "./CodeBlock.module.css";

function CodeBlock({ language = "text", value }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.language}>
          {language.toUpperCase()}
        </span>

        <button
          className={styles.copyButton}
          onClick={handleCopy}
        >
          {copied ? (
            <>
              <Check size={16} />
              Copied
            </>
          ) : (
            <>
              <Copy size={16} />
              Copy
            </>
          )}
        </button>
      </div>

      <SyntaxHighlighter
        language={language}
        style={oneDark}
        PreTag="div"
        wrapLongLines={true}
        useInlineStyles={true}
        codeTagProps={{
          style: {
            background: "transparent",
          },
        }}
        
       customStyle={{
        margin: 0,
        padding: "24px",
        background: "#0D1117",
        borderRadius: 0,
        fontSize: "15px",
        lineHeight: "1.8",
      }}
      >
        {value}
      </SyntaxHighlighter>
    </div>
  );
}

export default CodeBlock;