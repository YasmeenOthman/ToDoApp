import { useEffect, useState } from "react";
import quotes from "../../quotes.json";
import "./quote.css";

const ROTATE_MS = 12000; // 12 seconds per quote

// Random index that is never the same as the current one
const pickDifferent = (currentIndex) => {
  if (quotes.length < 2) return 0;
  let next;
  do {
    next = Math.floor(Math.random() * quotes.length);
  } while (next === currentIndex);
  return next;
};

const Quote = () => {
  const [index, setIndex] = useState(() => pickDifferent(-1));
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (paused || prefersReducedMotion) return;

    // Runs again whenever the quote changes, so a manual click resets the timer
    const timer = setTimeout(() => setIndex(pickDifferent), ROTATE_MS);
    return () => clearTimeout(timer);
  }, [index, paused]);

  const { quote, author } = quotes[index];

  return (
    <div
      className="quote-wrap"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* key makes React replace the element, which replays the fade-in */}
      <figure className="quote" key={index}>
        <blockquote className="quote__text">{quote}</blockquote>
        <figcaption className="quote__author">
          <cite>{author || "Unknown"}</cite>
        </figcaption>
      </figure>

      <button
        type="button"
        className="quote__next"
        onClick={() => setIndex(pickDifferent)}
      >
        Another quote
      </button>
    </div>
  );
};

export default Quote;
