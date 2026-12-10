"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import { BrainCircuit } from "lucide-react";

export default function AIStudyCoach() {
  const [subject, setSubject] = useState("");
  const [studyHours, setStudyHours] = useState("2");
  const [level, setLevel] = useState("Beginner");
  const [recommendation, setRecommendation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generatePlan(event) {
    event.preventDefault();
    setLoading(true); setError(""); setRecommendation("");
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, studyHours, level }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to generate a study plan.");
      setRecommendation(data.recommendation || "The AI returned an empty response. Please try again.");
    } catch (err) {
      setError(err.message || "Could not connect to the AI service.");
    } finally { setLoading(false); }
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="min-w-0 flex-1 p-6 md:p-10">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-3"><div className="rounded-xl bg-blue-100 p-3 text-blue-700"><BrainCircuit size={26} /></div><div><h1 className="text-3xl font-bold text-blue-900">AI Study Coach</h1><p className="mt-1 text-slate-600">Get a personalized study plan powered by Gemini AI.</p></div></div>
          <form onSubmit={generatePlan} className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div><label className="mb-2 block font-medium">Subject</label><input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Example: Data Structures" required className="w-full rounded-lg border p-3" /></div>
            <div><label className="mb-2 block font-medium">Available Study Hours</label><input type="number" min="0.5" max="12" step="0.5" value={studyHours} onChange={(e) => setStudyHours(e.target.value)} required className="w-full rounded-lg border p-3" /></div>
            <div><label className="mb-2 block font-medium">Student Level</label><select value={level} onChange={(e) => setLevel(e.target.value)} className="w-full rounded-lg border p-3"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div>
            <button type="submit" disabled={loading} className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50">{loading ? "Generating..." : "Generate Study Plan"}</button>
          </form>
          {error && <div className="mt-6 rounded-lg bg-red-50 p-4 text-red-700"><strong>Could not generate plan:</strong> {error}{error.toLowerCase().includes("api key") && <p className="mt-2 text-sm">Add GEMINI_API_KEY to a .env.local file in the project root, then restart the development server. Never share your API key in chat or GitHub.</p>}</div>}
          {recommendation && <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm"><h2 className="mb-4 text-xl font-bold text-blue-900">Your AI Study Plan</h2><div className="whitespace-pre-wrap leading-7 text-slate-700">{recommendation}</div></section>}
        </div>
      </main>
    </div>
  );
}
