import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { logout } from "./userSlice";
import { Task } from "../types/taskTypes";

// Re-export for convenience (existing imports still work)
export type { Task };

interface TasksState {
  items: Task[];
}

const initialState: TasksState = {
  items: [],
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setTasks(state, action: PayloadAction<Task[]>) {
      state.items = action.payload;
    },

    addTask(state, action: PayloadAction<Task>) {
      state.items.unshift(action.payload);
    },

    updateTask(state, action: PayloadAction<Task>) {
      state.items = state.items.map((task) =>
        task.id === action.payload.id ? action.payload : task
      );
    },

    deleteTask(state, action: PayloadAction<number>) {
      state.items = state.items.filter(
        (task) => task.id !== action.payload
      );
    },

    clearTasks(state) {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    // FIX: tasksSlice references userSlice.logout action — this is the
    // cross-slice dependency required by the assignment.
    builder.addCase(logout, (state) => {
      state.items = [];
    });
  },
});

export const {
  setTasks,
  addTask,
  updateTask,
  deleteTask,
  clearTasks,
} = tasksSlice.actions;

export default tasksSlice.reducer;
