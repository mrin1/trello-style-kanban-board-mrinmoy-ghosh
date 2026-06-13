"use client";

import React, { useState, useRef } from "react";
import { useParams } from "next/navigation";
import { Column } from "@/components/board/Column";
import { InviteModal } from "@/components/board/InviteModal";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import {
  Users,
  Globe,
  X,
  Loader2,
  Target,
  CheckCircle2,
  Calendar,
} from "lucide-react";
import { useKanbanStore } from "@/store/useKanbanStore";
import { Task } from "@/types/kanban";
import { toast } from "sonner";

function useTaskModal(boardId: string, setDueDate: (date: string) => void) {
  const store = useKanbanStore();

  const openCreate = (status: Task["status"]) => {
    setDueDate("");
    store.openModal("CREATE", boardId, null, status, "");
  };

  const openEdit = (task: Task) => {
    let safeDate = "";
    if ((task as any).due_date) {
      safeDate = (task as any).due_date.split("T")[0];
    }
    setDueDate(safeDate);
    store.openModal("EDIT", boardId, task.id, task.status, task.title);
  };

  const openDelete = (task: Task) => {
    store.openModal("DELETE", boardId, task.id, task.status, task.title);
  };

  return { openCreate, openEdit, openDelete };
}

function BoardPage() {
  const params = useParams();
  const boardId = params.id as string;

  const [localDueDate, setLocalDueDate] = useState("");
  const [isCustomProcessing, setIsCustomProcessing] = useState(false);

  const initialized = useRef(false);
  if (!initialized.current) {
    const { fetchBoards, fetchTasks } = useKanbanStore.getState();
    fetchBoards();
    fetchTasks();
    initialized.current = true;
  }

  const [isInviteOpen, setIsInviteOpen] = useState(false);

  const store = useKanbanStore();
  const modal = useTaskModal(boardId, setLocalDueDate);
  const board = store.boards.find((b) => b.id === boardId);

  const boardTasks = store.tasks.filter((t) => t.board_id === boardId);
  const totalTasks = boardTasks.length;
  const completedTasks = boardTasks.filter((t) => t.status === "DONE").length;
  const progressPercentage =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const handleConfirmAction = async () => {
    if (store.modalMode !== "DELETE" && !store.modalInputTitle.trim()) {
      toast.warning("Task details cannot be empty");
      return;
    }

    setIsCustomProcessing(true);
    const dateToSave = localDueDate ? localDueDate : null;

    try {
      if (store.modalMode === "CREATE" && store.activeTaskStatus) {
        const { error } = await supabase.from("tasks").insert([
          {
            title: store.modalInputTitle,
            status: store.activeTaskStatus,
            board_id: boardId,
            due_date: dateToSave,
          },
        ]);
        if (error) throw error;

        toast.success("Task added to your board!");
        store.fetchTasks();
        store.closeModal();
      } else if (store.modalMode === "EDIT" && store.activeTaskId) {
        const { error } = await supabase
          .from("tasks")
          .update({ title: store.modalInputTitle, due_date: dateToSave })
          .eq("id", store.activeTaskId);
        if (error) throw error;

        toast.success("Task details updated!");
        store.fetchTasks();
        store.closeModal();
      } else {
        await store.submitModal();
      }
    } catch (error: any) {
      console.error("Error saving task:", error);
      toast.error(`Database Error: ${error.message}`);
    } finally {
      setIsCustomProcessing(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col pt-6 md:pt-8 bg-[#090E17] h-screen overflow-hidden text-slate-100">
      <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] bg-emerald-600/10 blur-[150px] rounded-full pointer-events-none mix-blend-screen" />

      {store.modalMode !== "NONE" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#090E17] border border-white/10 p-6 md:p-8 rounded-[2rem] w-full max-w-sm shadow-2xl relative">
            <button
              onClick={store.closeModal}
              className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold text-white mb-2">
              {store.modalMode} TASK
            </h2>

            {store.modalMode !== "DELETE" && (
              <div className="space-y-4 mb-6">
                <textarea
                  autoFocus
                  value={store.modalInputTitle}
                  onChange={(e) => store.setModalInputTitle(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && !e.shiftKey && handleConfirmAction()
                  }
                  placeholder="Enter task details..."
                  className="w-full bg-black/20 border border-white/10 text-white p-4 rounded-xl focus:outline-none focus:border-emerald-500 min-h-[100px] resize-none"
                />

                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" /> Due
                    Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={localDueDate}
                    onChange={(e) => setLocalDueDate(e.target.value)}
                    onClick={(e) => e.currentTarget.showPicker()}
                    onKeyDown={(e) => e.preventDefault()}
                    className="w-full bg-black/20 border border-white/10 text-white p-3 rounded-xl focus:outline-none focus:border-emerald-500 color-scheme-dark text-sm cursor-pointer"
                  />
                </div>
              </div>
            )}

            <Button
              onClick={handleConfirmAction}
              disabled={store.isProcessing || isCustomProcessing}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold h-12 rounded-xl transition-all flex items-center justify-center"
            >
              {store.isProcessing || isCustomProcessing ? (
                <Loader2 className="animate-spin" />
              ) : (
                "Confirm Action"
              )}
            </Button>
          </div>
        </div>
      )}

      {isInviteOpen && (
        <InviteModal
          boardId={boardId}
          boardName={board?.title || "Board"}
          onClose={() => setIsInviteOpen(false)}
        />
      )}

      <div className="px-4 md:px-8 mb-6 md:mb-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 md:gap-6 z-10 relative">
        <div className="space-y-1 w-full lg:w-auto">
          <h1 className="text-2xl md:text-3xl font-extrabold text-white truncate">
            {board?.title || "Loading Workspace..."}
          </h1>
          <p className="text-xs md:text-sm text-slate-400 flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 md:w-4 md:h-4" /> Workspace visibility
            restricted
          </p>
        </div>

        <div className="w-full lg:flex-1 lg:max-w-md bg-white/[0.03] border border-white/5 p-3 md:p-4 rounded-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-xs md:text-sm font-semibold mb-2 md:mb-3">
            <span className="text-slate-300 flex items-center gap-2">
              <Target className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-400" />{" "}
              Goal Tracker
            </span>
            <span className="text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4" />{" "}
              {completedTasks} / {totalTasks}
            </span>
          </div>
          <div className="w-full h-2 md:h-3 bg-slate-900/80 rounded-full overflow-hidden shadow-inner">
            <div
              className="h-full bg-emerald-400 rounded-full transition-all duration-700 ease-out shadow-[0_0_15px_rgba(52,211,153,0.6)]"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <Button
          onClick={() => setIsInviteOpen(true)}
          className="bg-white hover:bg-slate-200 text-slate-950 font-bold rounded-full px-5 h-10 md:h-12 shadow-lg flex w-full lg:w-auto items-center justify-center"
        >
          <Users className="w-4 h-4 mr-2" /> Invite
        </Button>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden px-4 md:px-8 pb-4 md:pb-8 customized-scrollbar relative z-10 snap-x snap-mandatory">
        <div className="flex gap-4 md:gap-6 h-full items-start w-max">
          {["TODO", "IN_PROGRESS", "DONE"].map((colId) => {
            const columnTasks = store.tasks
              .filter((t) => t.status === colId && t.board_id === boardId)
              .sort((a, b) => a.position - b.position);

            return (
              <div key={colId} className="snap-center shrink-0 h-full">
                <Column
                  column={{ id: colId, title: colId.replace("_", " ") }}
                  tasks={columnTasks}
                  onAddTask={() => modal.openCreate(colId as Task["status"])}
                  onEditTask={(task) => modal.openEdit(task)}
                  onDeleteTask={(task) => modal.openDelete(task)}
                  onDropTask={store.updateTaskStatus}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
export default BoardPage;
