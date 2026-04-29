import { useState, useEffect } from "react";
import "./quote.css";
const QUOTES = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", cat: "Work" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein", cat: "Resilience" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius", cat: "Persistence" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon", cat: "Life" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", cat: "Dreams" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci", cat: "Creativity" },
  { text: "Do one thing every day that scares you.", author: "Eleanor Roosevelt", cat: "Courage" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky", cat: "Action" },
  { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford", cat: "Mindset" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb", cat: "Action" },
  { text: "An unexamined life is not worth living.", author: "Socrates", cat: "Life" },
  { text: "Creativity is intelligence having fun.", author: "Albert Einstein", cat: "Creativity" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe", cat: "Action" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela", cat: "Resilience" },
  { text: "Dream big. Start small. Act now.", author: "Robin Sharma", cat: "Dreams" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", cat: "Persistence" },
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt", cat: "Mindset" },
  { text: "You are never too old to set another goal or dream a new dream.", author: "C.S. Lewis", cat: "Dreams" },
  { text: "Hard work beats talent when talent doesn't work hard.", author: "Tim Notke", cat: "Work" },
  { text: "Courage is not the absence of fear, but action in spite of it.", author: "Mark Twain", cat: "Courage" },
];
 
const CATS = ["All", ...new Set(QUOTES.map((q) => q.cat))];


function CategoryPill({ label, active, onClick }) {
  return (
    <button
      className={`qg-cat-btn ${active ? "active" : "inactive"}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

function QuoteCard({ quote }) {
  return (
    <div className="qg-quote-card">
      <p>"{quote.text}"</p>
      <p>— {quote.author}</p>
    </div>
  );
}

export default function Quote() {
  const [quote, setQuote] = useState(null);
  const [cat, setCat] = useState("All");
  const [copied, setCopied] = useState(false);

  const getRandomQuote = () => {
    const filtered =
      cat === "All"
        ? QUOTES
        : QUOTES.filter((q) => q.cat === cat);

    const random =
      filtered[Math.floor(Math.random() * filtered.length)];

    setQuote(random);
  };
  useEffect(() => {
    getRandomQuote();
  }, [cat]);

  const handleCopy = () => {
    if (!quote) return;

    navigator.clipboard.writeText(
      `"${quote.text}" — ${quote.author}`
    );

    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // 🐦 tweet
  const tweet = () => {
    if (!quote) return;

    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        `"${quote.text}" — ${quote.author}`
      )}`
    );
  };

  return (
    <div>
      <h1>Quote Generator</h1>

      <div>
        {CATS.map((c) => (
          <CategoryPill
            key={c}
            label={c}
            active={c === cat}
            onClick={() => setCat(c)}
          />
        ))}
      </div>

      {quote && <QuoteCard quote={quote} />}

      <button onClick={getRandomQuote}>Next</button>
      <button onClick={handleCopy}>
        {copied ? "Copied!" : "Copy"}
      </button>
      <button onClick={tweet}>Tweet</button>
    </div>
  );
}