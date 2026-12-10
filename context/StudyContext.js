
"use client";

import { createContext, useContext, useEffect, useState } from "react";

const StudyContext = createContext();

function useSavedState(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) {
        setValue(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Storage read error:", error);
    }
    setLoaded(true);
  }, [key]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Storage save error:", error);
    }
  }, [key, value, loaded]);

  return [value, setValue];
}

export function StudyProvider({ children }) {
  const [subjects, setSubjects] = useSavedState("study_subjects", [
    { id: 1, name: "Mathematics", color: "blue" },
    { id: 2, name: "Data Structures", color: "purple" },
    { id: 3, name: "Database Management", color: "green" },
  ]);

  const [sessions, setSessions] = useSavedState("study_sessions", []);

  const [tasks, setTasks] = useSavedState("study_tasks", [
    {
      id: 1,
      title: "Complete Mathematics assignment",
      subject: "Mathematics",
      deadline: "2026-12-10",
      priority: "High",
      completed: false,
    },
    {
      id: 2,
      title: "Revise Linked Lists",
      subject: "Data Structures",
      deadline: "2026-12-12",
      priority: "Medium",
      completed: false,
    },
  ]);

  const [studyStats, setStudyStats] = useSavedState("study_stats", {
    totalStudyMinutes: 0,
    completedTasks: 0,
    totalSessions: 0,
  });

  const addTask = (task) => {
    setTasks((previous) => [
      ...previous,
      { id: Date.now(), ...task, completed: false },
    ]);
  };

  const deleteTask = (taskId) => {
    setTasks((previous) =>
      previous.filter((task) => task.id !== taskId)
    );
  };

  const updateTask = (taskId, updatedDetails) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === taskId ? { ...task, ...updatedDetails } : task
      )
    );
  };

  const completeTask = (taskId) => {
    const task = tasks.find((item) => item.id === taskId);
    if (!task || task.completed) return;

    setTasks((previous) =>
      previous.map((item) =>
        item.id === taskId ? { ...item, completed: true } : item
      )
    );

    setStudyStats((previous) => ({
      ...previous,
      completedTasks: previous.completedTasks + 1,
    }));
  };

  const addSession = (session) => {
    setSessions((previous) => [
      ...previous,
      { id: Date.now(), ...session },
    ]);

    setStudyStats((previous) => ({
      ...previous,
      totalStudyMinutes:
        previous.totalStudyMinutes + Number(session.duration || 0),
      totalSessions: previous.totalSessions + 1,
    }));
  };

  return (
    <StudyContext.Provider
      value={{
        subjects,
        setSubjects,
        sessions,
        tasks,
        setTasks,
        studyStats,
        addTask,
        deleteTask,
        updateTask,
        completeTask,
        addSession,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  const context = useContext(StudyContext);

  if (!context) {
    throw new Error("useStudy must be used inside StudyProvider");
  }

  return context;
}
