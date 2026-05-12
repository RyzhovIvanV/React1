import { configureStore } from "@reduxjs/toolkit";

import userReducer from "../store/userSlice";
import tasksReducer from "../store/tasksSlice";
import settingsReducer from "../store/settingsSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    tasks: tasksReducer,
    settings: settingsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;