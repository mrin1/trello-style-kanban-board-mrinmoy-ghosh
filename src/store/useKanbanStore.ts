import { create } from "zustand";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { KanbanState } from "@/types/kanban";

export const useKanbanStore = create<KanbanState>((set, get) => ({
  boards: [],
  tasks: [],

  modalMode: "NONE",
  activeTaskId: null,
  activeTaskStatus: null,
  activeBoardId: null,
  modalInputTitle: "",
  isProcessing: false,

  openModal: (mode, boardId, taskId = null, status = null, title = "") => {
    set({
      modalMode: mode,
      activeBoardId: boardId,
      activeTaskId: taskId,
      activeTaskStatus: status,
      modalInputTitle: title,
    });
  },

  closeModal: () => {
    set({
      modalMode: "NONE",
      modalInputTitle: "",
      activeTaskId: null,
      activeTaskStatus: null,
      isProcessing: false,
    });
  },

  setModalInputTitle: (title) => set({ modalInputTitle: title }),

  submitModal: async () => {
    const state = get();

    if (state.modalMode !== "DELETE" && !state.modalInputTitle.trim()) {
      toast.warning("Title cannot be empty");
      return;
    }

    set({ isProcessing: true });

    try {
      if (state.activeTaskId || state.activeTaskStatus) {
        if (
          state.modalMode === "CREATE" &&
          state.activeBoardId &&
          state.activeTaskStatus
        ) {
          await state.addTask(
            state.modalInputTitle,
            state.activeTaskStatus,
            state.activeBoardId,
          );
          toast.success("Task created!");
        } else if (state.modalMode === "EDIT" && state.activeTaskId) {
          await state.updateTaskTitle(
            state.activeTaskId,
            state.modalInputTitle,
          );
          toast.success("Task updated!");
        } else if (state.modalMode === "DELETE" && state.activeTaskId) {
          await state.deleteTask(state.activeTaskId);
          toast.success("Task deleted.");
        }
      } else {
        if (state.modalMode === "CREATE") {
          await state.addBoard(state.modalInputTitle);
          toast.success("Board created!");
        } else if (state.modalMode === "EDIT" && state.activeBoardId) {
          await state.updateBoard(state.activeBoardId, state.modalInputTitle);
          toast.success("Board updated!");
        } else if (state.modalMode === "DELETE" && state.activeBoardId) {
          await state.deleteBoard(state.activeBoardId);
          toast.success("Board deleted.");
        }
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Something went wrong.");
    } finally {
      get().closeModal();
    }
  },

  fetchBoards: async () => {
    const { data, error } = await supabase
      .from("boards")
      .select("*")
      .order("created_at");
    if (error) toast.error(`Database Error: ${error.message}`);
    if (data) set({ boards: data });
  },

  addBoard: async (title) => {
    const { data, error } = await supabase
      .from("boards")
      .insert([{ title }])
      .select()
      .single();
    if (error) toast.error(`Failed to create board: ${error.message}`);
    if (data) {
      set((state) => ({ boards: [...state.boards, data] }));
      return data.id;
    }
    return null;
  },

  updateBoard: async (id, title) => {
    set((state) => ({
      boards: state.boards.map((b) => (b.id === id ? { ...b, title } : b)),
    }));
    const { error } = await supabase
      .from("boards")
      .update({ title })
      .eq("id", id);
    if (error) toast.error(`Failed to update: ${error.message}`);
    return !error;
  },

  deleteBoard: async (id) => {
    set((state) => ({
      boards: state.boards.filter((b) => b.id !== id),
      tasks: state.tasks.filter((t) => t.board_id !== id),
    }));
    const { error } = await supabase.from("boards").delete().eq("id", id);
    if (error) toast.error(`Failed to delete: ${error.message}`);
    return !error;
  },

  fetchTasks: async () => {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at");
    if (error) toast.error(`Database Error: ${error.message}`);
    if (data) {
      set({
        tasks: data.map((t, i) => ({ ...t, column_id: t.status, position: i })),
      });
    }
  },

  addTask: async (title, status, board_id) => {
    const { data, error } = await supabase
      .from("tasks")
      .insert([{ title, status, board_id }])
      .select()
      .single();
    if (error) {
      console.error(error);
      toast.error(`Cannot save task! Supabase says: ${error.message}`);
    }
    if (data) {
      set((state) => ({
        tasks: [
          ...state.tasks,
          { ...data, column_id: data.status, position: state.tasks.length },
        ],
      }));
    }
  },

  updateTaskStatus: async (id, status) => {
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, status, column_id: status } : t,
      ),
    }));
    const { error } = await supabase
      .from("tasks")
      .update({ status })
      .eq("id", id);
    if (error) toast.error(`Failed to move task: ${error.message}`);
  },

  updateTaskTitle: async (id, title) => {
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, title } : t)),
    }));
    const { error } = await supabase
      .from("tasks")
      .update({ title })
      .eq("id", id);
    if (error) toast.error(`Failed to rename task: ${error.message}`);
    return !error;
  },

  deleteTask: async (id) => {
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) }));
    const { error } = await supabase.from("tasks").delete().eq("id", id);
    if (error) toast.error(`Failed to delete: ${error.message}`);
  },
}));
