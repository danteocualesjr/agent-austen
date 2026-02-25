import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getRandomQuote,
  getQuotesBySource,
  getAllSources,
  formatQuote,
  quotes,
} from "./quotes.js";

describe("quotes", () => {
  it("should have at least one quote", () => {
    assert.ok(quotes.length > 0);
  });

  it("each quote should have text and source", () => {
    for (const q of quotes) {
      assert.ok(typeof q.text === "string" && q.text.length > 0);
      assert.ok(typeof q.source === "string" && q.source.length > 0);
    }
  });
});

describe("getRandomQuote", () => {
  it("should return a quote object", () => {
    const quote = getRandomQuote();
    assert.ok(quote.text);
    assert.ok(quote.source);
  });

  it("should return quotes from the quotes array", () => {
    for (let i = 0; i < 20; i++) {
      const quote = getRandomQuote();
      assert.ok(quotes.includes(quote));
    }
  });
});

describe("getQuotesBySource", () => {
  it("should return quotes for a valid source", () => {
    const results = getQuotesBySource("Pride and Prejudice");
    assert.ok(results.length > 0);
    for (const q of results) {
      assert.equal(q.source, "Pride and Prejudice");
    }
  });

  it("should be case-insensitive", () => {
    const results = getQuotesBySource("pride and prejudice");
    assert.ok(results.length > 0);
  });

  it("should return empty array for unknown source", () => {
    const results = getQuotesBySource("Nonexistent Book");
    assert.equal(results.length, 0);
  });
});

describe("getAllSources", () => {
  it("should return unique sources", () => {
    const sources = getAllSources();
    const unique = new Set(sources);
    assert.equal(sources.length, unique.size);
  });

  it("should include known sources", () => {
    const sources = getAllSources();
    assert.ok(sources.includes("Pride and Prejudice"));
    assert.ok(sources.includes("Emma"));
  });
});

describe("formatQuote", () => {
  it("should format a quote with attribution", () => {
    const quote = { text: "Test quote.", source: "Test Book" };
    const formatted = formatQuote(quote);
    assert.ok(formatted.includes("Test quote."));
    assert.ok(formatted.includes("Jane Austen"));
    assert.ok(formatted.includes("Test Book"));
  });
});
