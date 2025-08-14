"use client";

import { useState, useEffect } from "react";
import { Quote } from "@/types";

export default function Home() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [randomQuote, setRandomQuote] = useState<Quote | null>(null);

  useEffect(() => {
    fetch("/api/quotes")
      .then(res => res.json())
      .then((data: Quote[]) => setQuotes(data));
  }, []);

  const getRandom = () => {
    fetch("/api/random")
      .then(res => res.json())
      .then((data: Quote) => setRandomQuote(data));
  };

  return (
    <main className="flex flex-col items-center min-h-screen bg-gray-50 text-gray-900 p-8">
      <h1 className="text-3xl font-semibold mb-6">📜 DnD Quotes</h1>

      <button
        onClick={getRandom}
        className="mb-8 px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
      >
        Get Random Quote
      </button>

      {randomQuote && (
        <div className="max-w-xl w-full text-center italic mb-8 p-4 border-l-4 border-indigo-600 bg-white rounded shadow">
          <p>"{randomQuote.text}"</p>
          <p className="mt-2 font-bold">— {randomQuote.author}</p>
        </div>
      )}

      <h2 className="text-2xl font-semibold mb-4">All Quotes</h2>
      <ul className="max-w-xl w-full space-y-3">
        {quotes.map(q => (
          <li
            key={q.id}
            className="bg-white p-4 rounded shadow hover:shadow-md transition"
          >
            <p className="italic mb-1">"{q.text}"</p>
            <p className="font-bold text-right">— {q.author}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
