"use client";
import { useState } from "react";
import { triggerHelloWorld, triggerSummarization } from "./actions";

export default function Home() {
  const [text, setText] = useState("");

  const handleSummarize = async () => {
    await triggerSummarization(text);
    alert("Event has been triggered!!");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-6 font-sans dark:bg-black">
      <div className="w-full max-w-2xl space-y-4">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          AI Summarizer
        </h1>
        <textarea
          className="min-h-[200px] w-full rounded-xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
          placeholder="Enter your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-black"
          onClick={() => handleSummarize()}
        >
          Summarize
        </button>
      </div>
    </div>
  );
}
