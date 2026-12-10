
"use client";

import { useState } from "react";

export default function AIStudyCoach() {
  const [subject, setSubject] = useState("");
  const [studyHours, setStudyHours] = useState("2");
  const [level, setLevel] = useState("Beginner");
  const [recommendation, setRecommendation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generatePlan(e) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setRecommendation("");

    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subject,
          studyHours,
          level,
        }),
      });

    const text = await response.text();

    let data;

    try {

        data = JSON.parse(text);
    }   catch {
        throw new Error("API returned an invalid response. Check your terminal.");
    }

      setRecommendation(data.recommendation);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-3xl">

        <h1 className="text-3xl font-bold text-blue-900">
          AI Study Coach
        </h1>

        <p className="mt-2 text-slate-600">
          Get a personalized study plan powered by Gemini AI.
        </p>

        <form
          onSubmit={generatePlan}
          className="mt-8 space-y-5 rounded-2xl bg-white p-6 shadow"
        >
          <div>
            <label className="mb-2 block font-medium">
              Subject
            </label>

            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Example: Data Structures"
              required
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Available Study Hours
            </label>

            <input
              type="number"
              min="0.5"
              max="12"
              step="0.5"
              value={studyHours}
              onChange={(e) => setStudyHours(e.target.value)}
              required
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Student Level
            </label>

            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full rounded-lg border p-3"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Study Plan"}
          </button>
        </form>

        {error && (
          <div className="mt-6 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        {recommendation && (
          <div className="mt-8 rounded-2xl bg-white p-6 shadow">
            <h2 className="mb-4 text-xl font-bold text-blue-900">
              Your AI Study Plan
            </h2>

            <div className="whitespace-pre-wrap leading-7 text-slate-700">
              {recommendation}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
