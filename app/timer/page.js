
import Sidebar from "../../components/Sidebar";
import FocusTimer from "../../components/FocusTimer";

export default function TimerPage() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="min-w-0 flex-1 p-6 md:p-10">
        <h1 className="mb-2 text-3xl font-bold text-slate-900">
          Focus Timer
        </h1>

        <p className="mb-8 text-slate-500">
          Use focused study sessions to improve your productivity.
        </p>

        <FocusTimer />
      </main>
    </div>
  );
}
