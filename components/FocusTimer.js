
"use client";

import { useEffect, useState } from "react";
import { useStudy } from "../context/StudyContext";
import { Play, Pause, RotateCcw, Timer } from "lucide-react";

export default function FocusTimer() {
  const { subjects, addSession } = useStudy();

  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(
    subjects[0]?.name || ""
  );

  // Countdown effect
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSecondsLeft((previous) => Math.max(previous - 1, 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  // Record the session when the timer reaches zero
  useEffect(() => {
    if (secondsLeft === 0 && isRunning) {
      setIsRunning(false);

      addSession({
        subject: selectedSubject,
        duration: 25,
        date: new Date().toISOString(),
      });
    }
  }, [secondsLeft, isRunning, selectedSubject, addSession]);

  // Convert seconds into MM:SS
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(
    seconds
  ).padStart(2, "0")}`;

  const handleStart = () => {
    if (secondsLeft > 0) {
      setIsRunning(true);
    }
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(25 * 60);
  };

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
          <Timer size={26} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Focus Session
          </h2>
          <p className="text-sm text-slate-500">
            Stay focused and achieve your study goals.
          </p>
        </div>
      </div>

      <label className="mb-2 block text-sm font-medium text-slate-700">
        Select Subject
      </label>

      <select
        value={selectedSubject}
        onChange={(event) => setSelectedSubject(event.target.value)}
        disabled={isRunning}
        className="mb-8 w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500"
      >
        {subjects.map((subject) => (
          <option key={subject.id} value={subject.name}>
            {subject.name}
          </option>
        ))}
      </select>

      <div className="mb-8 rounded-2xl bg-blue-50 p-8 text-center">
        <p className="mb-3 text-sm font-medium uppercase tracking-wider text-blue-600">
          Currently studying {selectedSubject}
        </p>

        <h1 className="text-6xl font-bold tabular-nums text-slate-900">
          {formattedTime}
        </h1>

        <p className="mt-3 text-sm text-slate-500">
          {isRunning ? "Keep going! You are doing great." : "25-minute focus session"}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={handleStart}
          disabled={isRunning || secondsLeft === 0}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Play size={18} /> Start
        </button>

        <button
          onClick={handlePause}
          disabled={!isRunning}
          className="flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 font-semibold text-white hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Pause size={18} /> Pause
        </button>

        <button
          onClick={handleReset}
          className="flex items-center gap-2 rounded-xl bg-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-300"
        >
          <RotateCcw size={18} /> Reset
        </button>
      </div>
    </div>
  );
}
