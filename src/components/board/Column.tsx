"use client";

import React from "react";
import {
  Plus,
  PenSquare,
  Trash2,
  CalendarClock,
  MoreVertical,
  Calendar,
} from "lucide-react";
import { Task } from "@/types/kanban";

function isOverdue(dueDate: string | null | undefined) {
  if (!dueDate) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const target = new Date(dueDate);
  target.setHours(0, 0, 0, 0);

  return target < today;
}

function formatShortDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

interface ColumnProps {
  column: { id: string; title: string };
  tasks: Task[];
  onAddTask: () => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (task: Task) => void;
  onDropTask: (taskId: string, newStatus: Task["status"]) => void;
}

const columnStyles: Record<
  string,
  { border: string; text: string; bg: string; dot: string }
> = {
  TODO: {
    border: "border-t-slate-500",
    text: "text-slate-300",
    bg: "bg-slate-500/10",
    dot: "bg-slate-500",
  },
  IN_PROGRESS: {
    border: "border-t-amber-500",
    text: "text-amber-400",
    bg: "bg-amber-500/10",
    dot: "bg-amber-500",
  },
  DONE: {
    border: "border-t-emerald-500",
    text: "text-emerald-400",
    bg: "bg-emerald-500/10",
    dot: "bg-emerald-500",
  },
};

const formatDate = (dateString?: string) => {
  if (!dateString) return "No Date";
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export function Column({
  column,
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onDropTask,
}: ColumnProps) {
  const style = columnStyles[column.id] || columnStyles["TODO"];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.add(
      "bg-white/[0.03]",
      "ring-2",
      "ring-dashed",
      "ring-white/20",
    );
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.currentTarget.classList.remove(
      "bg-white/[0.03]",
      "ring-2",
      "ring-dashed",
      "ring-white/20",
    );
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.remove(
      "bg-white/[0.03]",
      "ring-2",
      "ring-dashed",
      "ring-white/20",
    );

    const taskId = e.dataTransfer.getData("taskId");
    if (taskId) onDropTask(taskId, column.id as Task["status"]);
  };

  return (
    <div
      className={`w-[320px] shrink-0 flex flex-col bg-[#0f141e]/80 backdrop-blur-xl rounded-2xl border border-white/5 shadow-2xl h-max max-h-full border-t-4 ${style.border}`}
    >
      <div className="p-4 flex justify-between items-center border-b border-white/5">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${style.dot} shadow-[0_0_8px_currentColor]`}
          />
          <h3 className="font-bold text-white text-sm tracking-widest uppercase">
            {column.title}
          </h3>
          <span
            className={`text-xs font-bold px-2 py-0.5 rounded-full ${style.bg} ${style.text}`}
          >
            {tasks.length}
          </span>
        </div>
        <button
          onClick={onAddTask}
          className="text-slate-400 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-all"
        >
          <Plus size={18} />
        </button>
      </div>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className="flex-1 p-3 min-h-[150px] transition-all duration-300 rounded-b-2xl overflow-y-auto customized-scrollbar flex flex-col gap-3"
      >
        {tasks.map((task) => (
          <div
            key={task.id}
            draggable
            onDragStart={(e) => e.dataTransfer.setData("taskId", task.id)}
            className="bg-[#18202F] border border-slate-700/50 p-4 rounded-xl group relative overflow-hidden transition-all duration-300 hover:border-slate-500 hover:shadow-lg cursor-grab active:cursor-grabbing"
          >
            <div className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-30 text-white transition-opacity">
              <MoreVertical size={16} />
            </div>

            <div className="pl-2">
              <p className="text-sm font-semibold pr-10 text-slate-100 leading-snug">
                {task.title}
              </p>

              {(task as any).due_date && (
                <div
                  className={`mt-3 w-fit px-2.5 py-1 rounded-md text-[11px] font-bold flex items-center gap-1.5 border ${
                    isOverdue((task as any).due_date)
                      ? "bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-[0_0_10px_rgba(244,63,94,0.1)]"
                      : "bg-slate-800/50 text-slate-400 border-white/5"
                  }`}
                >
                  <Calendar size={12} />
                  {isOverdue((task as any).due_date) ? "Overdue: " : "Due: "}
                  {formatShortDate((task as any).due_date)}
                </div>
              )}

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 bg-slate-800/50 border border-slate-700/50 px-2 py-1 rounded-md shadow-inner">
                  <CalendarClock size={12} className="text-slate-500" />
                  {formatDate(task.created_at)}
                </div>

                <div className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500/50 flex items-center justify-center shadow-sm">
                  <span className="text-[9px] font-extrabold text-indigo-300">
                    MG
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute top-2 right-2 flex opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-l from-[#18202F] via-[#18202F] to-transparent pl-4 rounded-l-md">
              <button
                onClick={() => onEditTask(task)}
                className="p-1.5 text-slate-400 hover:text-amber-400 transition-all"
              >
                <PenSquare size={14} />
              </button>
              <button
                onClick={() => onDeleteTask(task)}
                className="p-1.5 text-slate-400 hover:text-rose-400 transition-all ml-1"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
