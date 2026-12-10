"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import { useStudy } from "../../context/StudyContext";
import { BookOpen, Plus, Trash2 } from "lucide-react";

const colors = ["blue", "purple", "green", "orange", "pink"];

export default function SubjectsPage() {
  const { subjects, setSubjects } = useStudy();
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function addSubject(event) {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;
    if (subjects.some((subject) => subject.name.toLowerCase() === cleanName.toLowerCase())) {
      setError("This subject already exists.");
      return;
    }
    setSubjects((previous) => [
      ...previous,
      { id: Date.now(), name: cleanName, color: colors[previous.length % colors.length] },
    ]);
    setName("");
    setError("");
  }

  function removeSubject(id) {
    setSubjects((previous) => previous.filter((subject) => subject.id !== id));
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="min-w-0 flex-1 p-6 md:p-10">
        <p className="text-sm font-semibold text-blue-600">STUDY ORGANIZATION</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">My Subjects</h1>
        <p className="mt-2 text-slate-500">Add and organize the subjects you are studying.</p>

        <form onSubmit={addSubject} className="mt-8 flex max-w-2xl flex-col gap-3 rounded-2xl border bg-white p-5 sm:flex-row">
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter subject name" className="min-w-0 flex-1 rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500" />
          <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"><Plus size={18} /> Add Subject</button>
          {error && <p className="text-sm text-red-600 sm:basis-full">{error}</p>}
        </form>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {subjects.map((subject) => (
            <article key={subject.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex min-w-0 items-center gap-3">
                <div className="rounded-xl bg-blue-100 p-3 text-blue-700"><BookOpen size={22} /></div>
                <div className="min-w-0"><h2 className="truncate font-semibold text-slate-800">{subject.name}</h2><p className="text-sm text-slate-500">Study subject</p></div>
              </div>
              <button type="button" onClick={() => removeSubject(subject.id)} aria-label={`Delete ${subject.name}`} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 size={18} /></button>
            </article>
          ))}
        </div>
        {subjects.length === 0 && <div className="mt-8 rounded-2xl border border-dashed bg-white p-10 text-center text-slate-500">No subjects yet. Add your first subject above.</div>}
      </main>
    </div>
  );
}
