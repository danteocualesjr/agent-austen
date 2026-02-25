const quotes = [
  {
    text: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
    source: "Pride and Prejudice",
  },
  {
    text: "The person, be it gentleman or lady, who has not pleasure in a good novel, must be intolerably stupid.",
    source: "Northanger Abbey",
  },
  {
    text: "I declare after all there is no enjoyment like reading!",
    source: "Pride and Prejudice",
  },
  {
    text: "There is nothing I would not do for those who are really my friends.",
    source: "Northanger Abbey",
  },
  {
    text: "One half of the world cannot understand the pleasures of the other.",
    source: "Emma",
  },
  {
    text: "To be fond of dancing was a certain step towards falling in love.",
    source: "Pride and Prejudice",
  },
  {
    text: "We are all fools in love.",
    source: "Pride and Prejudice",
  },
  {
    text: "A lady's imagination is very rapid; it jumps from admiration to love, from love to matrimony in a moment.",
    source: "Pride and Prejudice",
  },
  {
    text: "Selfishness must always be forgiven you know, because there is no hope of a cure.",
    source: "Mansfield Park",
  },
  {
    text: "Life seems but a quick succession of busy nothings.",
    source: "Mansfield Park",
  },
];

export function getRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

export function getQuotesBySource(source) {
  return quotes.filter(
    (q) => q.source.toLowerCase() === source.toLowerCase()
  );
}

export function getAllSources() {
  return [...new Set(quotes.map((q) => q.source))];
}

export function formatQuote(quote) {
  return `"${quote.text}"\n  — Jane Austen, ${quote.source}`;
}

export { quotes };
