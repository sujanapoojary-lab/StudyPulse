
"use client";

import { CheckCircle, Circle, Pencil, Trash2 } from "lucide-react";

export default function TaskCard({
  task,
  onEdit,
  onComplete,
  onDelete,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <button
            onClick={() => onComplete(task.id)}
            title="Mark task as complete"
            className="mt-1 text-blue-600"
          >
            {task.completed ? (
              <CheckCircle size={22} />
            ) : (
              <Circle size={22} />
            )}
          </button>

          <div>
            <h3
              className={`font-semibold ${
                task.completed
                  ? "text-slate-400 line-through"
                  : "text-slate-800"
              }`}
            >
              {task.title}
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Subject: {task.subject}
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Deadline: {task.deadline}
            </p>
          </div>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            task.priority === "High"
              ? "bg-red-100 text-red-700"
              : task.priority === "Medium"
              ? "bg-amber-100 text-amber-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {task.priority}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span
          className={`text-sm font-medium ${
            task.completed ? "text-green-600" : "text-blue-600"
          }`}
        >
          {task.completed ? "Completed" : "Pending"}
        </span>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(task)}
            disabled={task.completed}
            className="flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Pencil size={15} /> Edit
          </button>

          <button
            onClick={() => onDelete(task.id)}
            className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-100"
          >
            <Trash2 size={15} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
}
