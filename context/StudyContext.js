
"use client";

import { createContext, useContext, useState } from "react";

// Create the context
const StudyContext = createContext();

// Provider component
export function StudyProvider({ children }) {
  // Shared subjects
  const [subjects, setSubjects] = useState([
    { id: 1, name: "Mathematics", color: "blue" },
    { id: 2, name: "Data Structures", color: "purple" },
    { id: 3, name: "Database Management", color: "green" },
  ]);

  // Shared study sessions
  const [sessions, setSessions] = useState([]);

  // Shared tasks
 const [tasks, setTasks] = useState([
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

  // User study statistics
  const [studyStats, setStudyStats] = useState({
    totalStudyMinutes: 0,
    completedTasks: 0,
    totalSessions: 0,
  });

  // Add a new task
  const addTask = (task) => {
    const newTask = {
      id: Date.now(),
      ...task,
      completed: false,
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  };

  // Delete a task
  const deleteTask = (taskId) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskId)
    );
  };

  // Update a task
  const updateTask = (taskId, updatedDetails) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId
          ? { ...task, ...updatedDetails }
          : task
      )
    );
  };

  // Mark a task as completed
  const completeTask = (taskId) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId && !task.completed
          ? { ...task, completed: true }
          : task
      )
    );

    setStudyStats((previousStats) => {
      const task = tasks.find((item) => item.id === taskId);

      if (!task || task.completed) return previousStats;

      return {
        ...previousStats,
        completedTasks: previousStats.completedTasks + 1,
      };
    });
  };

  // Add a study session
  const addSession = (session) => {
    const newSession = {
      id: Date.now(),
      ...session,
    };

    setSessions((previousSessions) => [
      ...previousSessions,
      newSession,
    ]);

    setStudyStats((previousStats) => ({
      ...previousStats,
      totalStudyMinutes:
        previousStats.totalStudyMinutes +
        Number(session.duration || 0),
      totalSessions: previousStats.totalSessions + 1,
    }));
  };

  // Share data and functions with the application
  return (
    <StudyContext.Provider
      value={{
        subjects,
        setSubjects,
        sessions,
        tasks,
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

// Custom hook to access shared context
export function useStudy() {
  const context = useContext(StudyContext);

  if (!context) {
    throw new Error("useStudy must be used inside StudyProvider");
  }

  return context;
}
