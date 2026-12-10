
import Link from "next/link";
import {
  GraduationCap,
  BrainCircuit,
  Timer,
  ChartNoAxesCombined,
  ClipboardCheck,
  ArrowRight,
  BookOpen,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Timer,
    title: "Smart Study Timer",
    description:
      "Track focused study sessions and understand how much time you spend learning.",
  },
  {
    icon: BookOpen,
    title: "Subject Management",
    description:
      "Organize your subjects and build a consistent academic study routine.",
  },
  {
    icon: ClipboardCheck,
    title: "Assignment Planner",
    description:
      "Manage assignments, deadlines and pending academic activities.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Study Analytics",
    description:
      "Discover your weekly learning patterns through visual study reports.",
  },
  {
    icon: BrainCircuit,
    title: "AI Study Coach",
    description:
      "Receive intelligent study suggestions based on your learning progress.",
  },
];

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
        <Icon size={24} />
      </div>

      <h3 className="mb-2 text-lg font-bold text-slate-800">
        {title}
      </h3>

      <p className="text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Navigation */}
      <nav className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5 md:px-12">

        <Link href="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-blue-600 p-2 text-white">
            <GraduationCap size={25} />
          </div>

          <span className="text-xl font-bold text-blue-800">
            StudyPulse
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#features" className="hover:text-blue-600">
            Features
          </a>

          <a href="#about" className="hover:text-blue-600">
            About
          </a>

          <Link
            href="/dashboard"
            className="rounded-xl bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            Get Started
          </Link>
        </div>

        <Link
          href="/dashboard"
          className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white md:hidden"
        >
          Start
        </Link>
      </nav>

      {/* Hero section */}
      <section
        id="about"
        className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28"
      >
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            <Sparkles size={17} />
            Your personal study companion
          </div>

          <h1 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
            Make every
            <span className="block text-blue-600">
              study hour count.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-slate-500 md:text-lg">
            StudyPulse helps students organize study sessions,
            manage assignments, track academic progress and
            improve learning habits with AI-powered guidance.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
            >
              Get Started
              <ArrowRight size={19} />
            </Link>

            <a
              href="#features"
              className="rounded-xl border border-slate-300 bg-white px-6 py-4 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Explore Features
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500">
            <span>✓ Track study time</span>
            <span>✓ Manage assignments</span>
            <span>✓ Improve productivity</span>
          </div>
        </div>

        {/* Dashboard preview */}
        <div className="rounded-3xl border border-blue-100 bg-white p-5 shadow-2xl shadow-blue-100 md:p-8">
          <div className="mb-7 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">
                Productivity overview
              </p>
              <h2 className="mt-1 text-xl font-bold text-slate-800">
                Your Study Progress
              </h2>
            </div>

            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <ChartNoAxesCombined size={25} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-blue-50 p-5">
              <Timer className="mb-3 text-blue-600" size={24} />
              <p className="text-sm text-slate-500">
                Study hours
              </p>
              <h3 className="mt-2 text-3xl font-bold text-blue-800">
                22.5
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                This week
              </p>
            </div>

            <div className="rounded-2xl bg-purple-50 p-5">
              <ClipboardCheck className="mb-3 text-purple-600" size={24} />
              <p className="text-sm text-slate-500">
                Tasks completed
              </p>
              <h3 className="mt-2 text-3xl font-bold text-purple-800">
                12
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                This week
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-slate-50 p-5">
            <div className="mb-4 flex justify-between">
              <p className="text-sm font-semibold text-slate-700">
                Weekly study goal
              </p>
              <p className="text-sm font-bold text-blue-600">
                75%
              </p>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-200">
              <div className="h-full w-3/4 rounded-full bg-blue-600" />
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Keep going! You are making progress.
            </p>
          </div>
        </div>
      </section>

      {/* Features section */}
      <section
        id="features"
        className="bg-white px-6 py-20 md:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-semibold text-blue-600">
              WHAT STUDYPULSE OFFERS
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Everything you need to study smarter
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              Bring your academic activities together in one
              organized productivity platform.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl rounded-3xl bg-blue-700 px-6 py-14 text-white md:px-12">
          <h2 className="text-3xl font-bold">
            Start building better study habits.
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
            Take control of your study routine and make your
            academic goals easier to achieve.
          </p>

          <Link
            href="/dashboard"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 font-bold text-blue-700 hover:bg-blue-50"
          >
            Open StudyPulse
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-6 py-6 text-center text-sm text-slate-500">
        © 2026 StudyPulse. Built for smarter learning.
      </footer>
    </main>
  );
}
