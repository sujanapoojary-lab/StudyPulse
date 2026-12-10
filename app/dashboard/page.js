
import Sidebar from "../../components/Sidebar";
import StatCard from "../../components/StatCard";

import {
  Clock,
  BookOpen,
  ClipboardCheck,
  Target,
} from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar navigation */}
      <Sidebar />

      {/* Main dashboard */}
      <main className="min-w-0 flex-1 p-6 md:p-10">

        {/* Welcome section */}
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-600">
            STUDENT PRODUCTIVITY
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Welcome to StudyPulse!
          </h1>

          <p className="mt-2 text-slate-500">
            Track your learning, organize your tasks and achieve
            your academic goals.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Study Hours"
            value="22.5 hrs"
            icon={Clock}
            description="Hours studied this week"
            color="blue"
          />

          <StatCard
            title="My Subjects"
            value="5"
            icon={BookOpen}
            description="Subjects being tracked"
            color="purple"
          />

          <StatCard
            title="Completed Tasks"
            value="12"
            icon={ClipboardCheck}
            description="Tasks completed this week"
            color="green"
          />

          <StatCard
            title="Weekly Goal"
            value="75%"
            icon={Target}
            description="Progress towards your goal"
            color="orange"
          />

        </div>

        {/* Study information */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-800">
              Today's Study Plan
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Organize your learning activities for today.
            </p>

            <div className="mt-6 space-y-4">

              <div className="rounded-xl bg-blue-50 p-4">
                <h3 className="font-semibold text-blue-800">
                  Mathematics
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Practice problem solving – 1 hour
                </p>
              </div>

              <div className="rounded-xl bg-purple-50 p-4">
                <h3 className="font-semibold text-purple-800">
                  Data Structures
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Revise linked lists – 45 minutes
                </p>
              </div>

              <div className="rounded-xl bg-green-50 p-4">
                <h3 className="font-semibold text-green-800">
                  Database Management
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Complete SQL exercises – 30 minutes
                </p>
              </div>

            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-800">
              Productivity Tips
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Build better learning habits with these suggestions.
            </p>

            <div className="mt-6 space-y-5">

              <div>
                <h3 className="font-semibold text-slate-800">
                  1. Follow the Pomodoro technique
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Study for 25 minutes and take a short break.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">
                  2. Set daily study goals
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Divide large academic tasks into smaller goals.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800">
                  3. Review your progress
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Analyze your study habits every week.
                </p>
              </div>

            </div>
          </section>

        </div>

      </main>
    </div>
  );
}
