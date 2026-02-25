import { createServer } from "node:http";
import { getRandomQuote, getQuotesBySource, getAllSources, formatQuote } from "./quotes.js";

const PORT = process.env.PORT || 3000;

function jsonResponse(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data, null, 2));
}

function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.pathname;

  if (path === "/" || path === "/api") {
    jsonResponse(res, 200, {
      name: "Agent Austen",
      description: "A Jane Austen quote API",
      endpoints: [
        "GET /api/quote - Random quote",
        "GET /api/quotes?source=<book> - Quotes by source",
        "GET /api/sources - All available sources",
        "GET /api/health - Health check",
      ],
    });
    return;
  }

  if (path === "/api/quote") {
    const quote = getRandomQuote();
    jsonResponse(res, 200, { quote, formatted: formatQuote(quote) });
    return;
  }

  if (path === "/api/quotes") {
    const source = url.searchParams.get("source");
    if (!source) {
      jsonResponse(res, 400, { error: "Missing 'source' query parameter" });
      return;
    }
    const quotes = getQuotesBySource(source);
    if (quotes.length === 0) {
      jsonResponse(res, 404, {
        error: `No quotes found for source: ${source}`,
        availableSources: getAllSources(),
      });
      return;
    }
    jsonResponse(res, 200, { source, count: quotes.length, quotes });
    return;
  }

  if (path === "/api/sources") {
    jsonResponse(res, 200, { sources: getAllSources() });
    return;
  }

  if (path === "/api/health") {
    jsonResponse(res, 200, { status: "ok", uptime: process.uptime() });
    return;
  }

  jsonResponse(res, 404, { error: "Not found" });
}

export function startServer(port = PORT) {
  const server = createServer(handleRequest);

  return new Promise((resolve) => {
    server.listen(port, () => {
      console.log(`Agent Austen running at http://localhost:${port}`);
      resolve(server);
    });
  });
}

export { PORT };
