
"use client";

import { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar";
import TaskCard from "../../components/TaskCard";
import { useStudy } from "../../context/StudyContext";
import { Plus, ClipboardList } from "lucide-react";

const emptyForm = {
  title: "",
  subject: "",
  deadline: "",
  priority: "Medium",
};

export default function TasksPage() {
  const { subjects, setTasks: setSharedTasks } = useStudy();
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // GET: Load tasks from API
  useEffect(() => {
    async function fetchTasks() {
      try {
        setLoading(true);

        const response = await fetch("/api/tasks");

        if (!response.ok) {
          throw new Error("Unable to load tasks");
        }

        const data = await response.json();
        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

    useEffect(() => {
    if (loading || (error && tasks.length === 0)) return;
    setSharedTasks(tasks);
  }, [tasks, loading, error, setSharedTasks]);

  // Handle form input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // POST: Add task / PATCH: Edit task
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (
      !form.title.trim() ||
      !form.subject ||
      !form.deadline ||
      !form.priority
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setSaving(true);

      const isEditing = editingId !== null;

      const response = await fetch(
        isEditing ? `/api/tasks/${editingId}` : "/api/tasks",
        {
          method: isEditing ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save task");
      }

      if (isEditing) {
        setTasks((previous) =>
          previous.map((task) =>
            task.id === editingId ? data : task
          )
        );
      } else {
        setTasks((previous) => [...previous, data]);
      }

      setForm(emptyForm);
      setEditingId(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Load task details into form
  const handleEdit = (task) => {
    setEditingId(task.id);

    setForm({
      title: task.title,
      subject: task.subject,
      deadline: task.deadline,
      priority: task.priority,
    });

    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  };

  // PATCH: Complete a task
  const handleComplete = async (taskId) => {
    try {
      setError("");

      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ completed: true }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to complete task");
      }

      setTasks((previous) =>
        previous.map((task) =>
          task.id === taskId ? data : task
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // DELETE: Remove a task
  const handleDelete = async (taskId) => {
    try {
      setError("");

      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete task");
      }

      setTasks((previous) =>
        previous.filter((task) => task.id !== taskId)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const pendingTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="min-w-0 flex-1 p-6 md:p-10">
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-600">
            STUDY ORGANIZATION
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Tasks & Assignments
          </h1>

          <p className="mt-2 text-slate-500">
            Organize your assignments and keep track of deadlines.
          </p>
        </div>

        {/* Task statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Total Tasks</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              {tasks.length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Pending Tasks</p>
            <h2 className="mt-2 text-2xl font-bold text-amber-600">
              {pendingTasks.length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Completed Tasks</p>
            <h2 className="mt-2 text-2xl font-bold text-green-600">
              {completedTasks.length}
            </h2>
          </div>
        </div>

        {/* Add or edit task form */}
        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-slate-800">
            <Plus size={22} className="text-blue-600" />
            {editingId !== null ? "Edit Assignment" : "Add New Assignment"}
          </h2>

          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Assignment Title *
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Example: Complete DSA assignment"
                required
                className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Subject *
              </label>

              <select
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500"
              >
                <option value="">Select a subject</option>

                {subjects.map((subject) => (
                  <option key={subject.id} value={subject.name}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Deadline *
              </label>

              <input
                type="date"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Priority *
              </label>

              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            {error && (
              <p className="text-sm text-red-600 md:col-span-2">
                {error}
              </p>
            )}

            <div className="flex flex-wrap gap-3 md:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId !== null
                    ? "Save Changes"
                    : "Add Assignment"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  onClick={handleCancel}
                  className="rounded-xl bg-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-300"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Display tasks */}
        <section>
          <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-slate-800">
            <ClipboardList size={22} />
            My Assignments
          </h2>

          {loading ? (
            <p className="rounded-xl bg-white p-8 text-center text-blue-600">
              Loading tasks...
            </p>
          ) : tasks.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="font-medium text-slate-700">
                No assignments added yet.
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Add your first assignment using the form above.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEdit}
                  onComplete={handleComplete}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
