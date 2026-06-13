"use client";

import React, { useRef } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Plus,
  Layout,
  ArrowRight,
  CalendarClock,
  X,
  Loader2,
  PenSquare,
  Trash2,
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import { useKanbanStore } from "@/store/useKanbanStore";

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

function useBoardModal() {
  const store = useKanbanStore();

  const openCreate = () => store.openModal("CREATE", "");

  const openEdit = (e: React.MouseEvent, id: string, title: string) => {
    e.preventDefault();
    e.stopPropagation();
    store.openModal("EDIT", id, null, null, title);
  };

  const openDelete = (e: React.MouseEvent, id: string, title: string) => {
    e.preventDefault();
    e.stopPropagation();
    store.openModal("DELETE", id, null, null, title);
  };

  return { openCreate, openEdit, openDelete };
}

function DashboardPage() {
  const store = useKanbanStore();
  const user = useAuthStore((state) => state.user);
  const modal = useBoardModal();

  const initialized = useRef(false);
  if (!initialized.current) {
    const { fetchBoards, fetchTasks } = useKanbanStore.getState();
    if (store.boards.length === 0) fetchBoards();
    if (store.tasks.length === 0) fetchTasks();
    initialized.current = true;
  }

  const firstName =
    user?.user_metadata?.full_name?.split(" ")[0] || "Developer";

  return (
    <div className="min-h-screen bg-[#090E17] p-6 md:p-12 relative overflow-hidden font-sans text-slate-100">
      {store.modalMode !== "NONE" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#090E17] border border-white/10 p-8 rounded-[2rem] w-full max-w-md shadow-2xl relative">
            <button
              onClick={store.closeModal}
              className="absolute top-6 right-6 text-slate-400 hover:text-white"
            >
              <X />
            </button>
            <h2 className="text-2xl font-bold text-white mb-6">
              {store.modalMode} BOARD
            </h2>

            {store.modalMode !== "DELETE" && (
              <textarea
                autoFocus
                value={store.modalInputTitle}
                onChange={(e) => store.setModalInputTitle(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && !e.shiftKey && store.submitModal()
                }
                placeholder="Enter board title..."
                className="w-full bg-black/20 border border-white/10 text-white p-4 rounded-xl mb-6 outline-none focus:border-emerald-500 min-h-[100px] resize-none"
              />
            )}
            <Button
              onClick={store.submitModal}
              disabled={store.isProcessing}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold h-12 rounded-xl"
            >
              {store.isProcessing ? (
                <Loader2 className="animate-spin" />
              ) : (
                "Confirm"
              )}
            </Button>
          </div>
        </div>
      )}

      <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 relative z-10">
        <div>
          <h1 className="text-4xl font-extrabold text-white">
            Welcome back, {firstName}
          </h1>
          <p className="text-slate-400 text-lg mt-2">
            Manage your boards and track project progress.
          </p>
        </div>
        <Button
          onClick={modal.openCreate}
          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold h-12 rounded-2xl px-6 w-full md:w-auto"
        >
          <Plus className="mr-2" /> Create Board
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {store.boards.map((board) => {
          const boardTasks = store.tasks.filter((t) => t.board_id === board.id);
          const completed = boardTasks.filter(
            (t) => t.status === "DONE",
          ).length;
          const pct =
            boardTasks.length > 0
              ? Math.round((completed / boardTasks.length) * 100)
              : 0;

          return (
            <Link
              href={`/dashboard/board/${board.id}`}
              key={board.id}
              className="block group"
            >
              <div className="relative min-h-[250px] rounded-[2rem] bg-white/[0.03] border border-white/5 p-8 flex flex-col justify-between shadow-2xl hover:border-emerald-500/30 transition-all">
                <div className="flex justify-between items-start">
                  <div className="p-3 rounded-2xl bg-slate-800/50 border border-white/5">
                    <Layout className="text-emerald-400" />
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => modal.openEdit(e, board.id, board.title)}
                      className="p-2 text-slate-400 hover:text-emerald-400"
                    >
                      <PenSquare size={18} />
                    </button>
                    <button
                      onClick={(e) =>
                        modal.openDelete(e, board.id, board.title)
                      }
                      className="p-2 text-slate-400 hover:text-rose-400"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-xl font-bold text-white mb-4 line-clamp-1">
                    {board.title}
                  </h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold text-slate-400">
                      <span>
                        {completed}/{boardTasks.length} Tasks
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-[11px] font-bold text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <CalendarClock size={12} /> {formatDate(board.created_at)}
                  </span>
                  <span className="group-hover:text-emerald-400 flex items-center">
                    Open{" "}
                    <ArrowRight
                      size={14}
                      className="ml-1 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
export default DashboardPage;
