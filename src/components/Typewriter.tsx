import { useState, useEffect } from "react";

interface TypewriterProps {
  text: string;
  speed?: number;
  delay?: number;
}

export function Typewriter({ text, speed = 15, delay = 0 }: TypewriterProps) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let isMounted = true;
    setDisplayedText("");

    const startTimeout = setTimeout(() => {
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (!isMounted) return;
        
        if (currentIndex < text.length) {
          // Type letter by letter
          setDisplayedText(text.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(interval);
        }
      }, speed);

      return () => {
        clearInterval(interval);
      };
    }, delay);

    return () => {
      isMounted = false;
      clearTimeout(startTimeout);
    };
  }, [text, speed, delay]);

  return (
    <span className="font-mono text-sm leading-relaxed tracking-wide text-slate-300">
      {displayedText}
      <span className="inline-block w-1.5 h-4 ml-1 bg-emerald-500 animate-pulse" />
    </span>
  );
}
