"use client";

import Sidebar from "../../components/Sidebar";
import { useStudy } from "../../context/StudyContext";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BookOpen, Clock, ClipboardCheck } from "lucide-react";

export default function AnalyticsPage() {
  const { sessions, studyStats, tasks, subjects } = useStudy();
  const totalHours = (studyStats.totalStudyMinutes / 60).toFixed(1);
  const completedTasks = tasks.filter((task) => task.completed).length;
  const chartData = subjects.map((subject) => ({
    subject: subject.name.length > 13 ? `${subject.name.slice(0, 12)}…` : subject.name,
    minutes: sessions.filter((session) => session.subject === subject.name).reduce((sum, session) => sum + Number(session.duration || 0), 0),
  }));

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="min-w-0 flex-1 p-6 md:p-10">
        <p className="text-sm font-semibold text-blue-600">YOUR PERFORMANCE</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Study Analytics</h1>
        <p className="mt-2 text-slate-500">Review your recorded study activity and progress.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Stat icon={Clock} title="Study time" value={`${studyStats.totalStudyMinutes} min`} />
          <Stat icon={ClipboardCheck} title="Completed tasks" value={completedTasks} />
          <Stat icon={BookOpen} title="Subjects" value={subjects.length} />
        </div>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 md:p-7">
          <h2 className="text-xl font-bold text-slate-800">Study time by subject</h2>
          <p className="mt-1 text-sm text-slate-500">Based on completed focus sessions recorded in this app.</p>
          {sessions.length === 0 ? (
            <div className="mt-6 rounded-xl bg-blue-50 p-8 text-center text-slate-600">No study sessions recorded yet. Complete a focus session to see your analytics here.</div>
          ) : (
            <div className="mt-6 h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="subject" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="minutes" name="Study minutes" fill="#2563eb" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>
        <p className="mt-4 text-xs text-slate-400">Note: These figures use the current app session's shared state. They reset when the app's in-memory state is cleared or the server is restarted.</p>
      </main>
    </div>
  );
}

function Stat({ icon: Icon, title, value }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-5"><div className="flex items-center gap-3 text-blue-600"><Icon size={21} /><span className="text-sm text-slate-500">{title}</span></div><p className="mt-3 text-3xl font-bold text-slate-900">{value}</p></div>;
}
