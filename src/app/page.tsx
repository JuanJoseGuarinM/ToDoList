"use client";

import { Card } from "@/components/Card";
import { useEffect, useState } from "react";

interface Task {
  id: string;
  title: string;
  startDate?: number;
  endDate?: number;
  state: "pending" | "inProgress" | "done";
}

export default function Home() {
  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const res = await fetch("/api/todolist");
      if (res.ok) {
        const data = await res.json();
        setTasks(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const addTask = async () => {
    if (!title.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      state: "pending",
    };

    try {
      const res = await fetch("/api/todolist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      });

      if (res.ok) {
        setTasks((prev) => [...prev, newTask]);
        setTitle("");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const startTask = async (id: string) => {
    const fields = { id, state: "inProgress" as const, startDate: Date.now() };

    try {
      const res = await fetch("/api/todolist", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });

      if (res.ok) {
        setTasks((prev) =>
          prev.map((t) => (t.id === id ? { ...t, ...fields } : t))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const completeTask = async (id: string) => {
    const fields = { id, state: "done" as const, endDate: Date.now() };

    try {
      const res = await fetch("/api/todolist", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });

      if (res.ok) {
        setTasks((prev) =>
          prev.map((t) => (t.id === id ? { ...t, ...fields } : t))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      const res = await fetch(`/api/todolist?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setTasks((prev) => prev.filter((t) => t.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const pending = tasks.filter((t) => t.state === "pending");
  const inProgress = tasks.filter((t) => t.state === "inProgress");
  const done = tasks.filter((t) => t.state === "done");

  return (
    <div className="flex flex-col flex-1 items-center justify-start bg-zinc-50 font-sans min-h-screen p-8 dark:bg-black">
      <div className="w-full max-w-5xl flex flex-col items-center">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Tablero de Tareas</h1>

        <div className="todo-input mb-8">
          <input
            placeholder="Nueva tarea..."
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button className="btn-add" onClick={addTask}>
            Agregar
          </button>
        </div>

        <div className="trello-board">
          {/* Columna Pendientes */}
          <div className="trello-column">
            <div className="trello-column-header">
              <h2 className="trello-column-title">Pendientes</h2>
              <span className="trello-column-count">{pending.length}</span>
            </div>
            <div className="trello-cards-container">
              {pending.map((task) => (
                <Card
                  key={task.id}
                  id={task.id}
                  description={task.title}
                  state={task.state}
                  startDate={task.startDate}
                  endDate={task.endDate}
                  handleStart={startTask}
                  handleEnd={completeTask}
                  handleDelete={deleteTask}
                />
              ))}
            </div>
          </div>

          {/* Columna En Progreso */}
          <div className="trello-column">
            <div className="trello-column-header">
              <h2 className="trello-column-title">En Progreso</h2>
              <span className="trello-column-count">{inProgress.length}</span>
            </div>
            <div className="trello-cards-container">
              {inProgress.map((task) => (
                <Card
                  key={task.id}
                  id={task.id}
                  description={task.title}
                  state={task.state}
                  startDate={task.startDate}
                  endDate={task.endDate}
                  handleStart={startTask}
                  handleEnd={completeTask}
                  handleDelete={deleteTask}
                />
              ))}
            </div>
          </div>

          {/* Columna Completado */}
          <div className="trello-column">
            <div className="trello-column-header">
              <h2 className="trello-column-title">Completado</h2>
              <span className="trello-column-count">{done.length}</span>
            </div>
            <div className="trello-cards-container">
              {done.map((task) => (
                <Card
                  key={task.id}
                  id={task.id}
                  description={task.title}
                  state={task.state}
                  startDate={task.startDate}
                  endDate={task.endDate}
                  handleStart={startTask}
                  handleEnd={completeTask}
                  handleDelete={deleteTask}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
