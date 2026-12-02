import React from "react";

/**
 * Accessible split-text reveal that animates each word and character on mount.
 */
export function SplitText({
  text,
  as: Tag = "span",
  className = "",
  baseDelayMs = 0,
  stepMs = 22,
}) {
  const words = text.split(" ");
  let charCounter = 0;

  return (
    <Tag className={`split-text ${className}`.trim()} aria-label={text}>
      {words.map((word, wordIndex) => {
        const characters = Array.from(word);
        return (
          <React.Fragment key={`${word}-${wordIndex}`}>
            <span className="split-word" aria-hidden="true">
              {characters.map((char, charIndex) => {
                const index = charCounter++;
                return (
                  <span
                    key={`${char}-${charIndex}`}
                    className="split-char"
                    style={{ "--char-delay": `${baseDelayMs + index * stepMs}ms` }}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
            {wordIndex < words.length - 1 ? " " : null}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}
