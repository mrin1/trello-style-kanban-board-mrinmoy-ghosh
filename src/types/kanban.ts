export interface Board {
  id: string;
  title: string;
  user_id: string;
  created_at: string;
}

export interface Column {
  id: string;
  board_id: string;
  title: string;
  position: number;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: "TODO" | "IN_PROGRESS" | "DONE"; 
  user_id?: string;
  board_id: string; 
  column_id: string; 
  position: number;  
  created_at: string; 
  due_date?: string | null; 
}

export interface KanbanState {
  boards: Board[];
  tasks: Task[];
  
  modalMode: "NONE" | "CREATE" | "EDIT" | "DELETE";
  activeTaskId: string | null;
  activeTaskStatus: Task["status"] | null;
  activeBoardId: string | null;
  modalInputTitle: string;
  isProcessing: boolean;

  fetchBoards: () => Promise<void>;
  addBoard: (title: string) => Promise<string | null>;
  updateBoard: (boardId: string, newTitle: string) => Promise<boolean>;
  deleteBoard: (boardId: string) => Promise<boolean>;
  fetchTasks: () => Promise<void>;
  addTask: (title: string, status: Task["status"], board_id: string) => Promise<void>;
  updateTaskStatus: (taskId: string, newStatus: Task["status"]) => Promise<void>;
  updateTaskTitle: (taskId: string, newTitle: string) => Promise<boolean>;
  deleteTask: (taskId: string) => Promise<void>;

  openModal: (mode: "CREATE" | "EDIT" | "DELETE", boardId: string, taskId?: string | null, status?: Task["status"] | null, title?: string) => void;
  closeModal: () => void;
  setModalInputTitle: (title: string) => void;
  submitModal: () => Promise<void>;
}