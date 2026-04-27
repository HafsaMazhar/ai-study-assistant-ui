"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!question.trim()) {
      setAnswer("Please enter a question first.");
      return;
    }

    setLoading(true);
    setAnswer("Thinking...");

    try {
      const res = await fetch("http://localhost:5000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();
      setAnswer(data.answer || "No response received.");
    } catch (error) {
      console.error(error);
      setAnswer("Cannot connect to backend.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-3xl bg-white shadow-2xl rounded-2xl p-8"
      >
        <h1 className="text-3xl font-bold text-blue-700 text-center mb-6">
          AI Study Assistant
        </h1>

        <textarea
  rows={6}
  placeholder="Ask your study question..."
  value={question}
  onChange={(e) => setQuestion(e.target.value)}
  style={{
    width: "100%",
    padding: 12,
    fontSize: 16,
    borderRadius: 12,
    border: "1px solid #93c5fd",
    outline: "none",
    color: "#111827", // 👈 DARK TEXT FIX
    backgroundColor: "#ffffff",
  }}
/>

        <div className="flex justify-center mt-6">
          <button
            onClick={askAI}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition duration-200 disabled:opacity-50"
          >
            {loading ? "Thinking..." : "Ask AI"}
          </button>
        </div>

        <motion.div
          key={answer}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-5"
        >
          <h2 className="text-xl font-semibold text-blue-700 mb-2">
            Answer
          </h2>

          <p className="whitespace-pre-wrap text-gray-800 leading-relaxed">
            {answer}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}