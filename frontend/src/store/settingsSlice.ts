import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface SettingsState {
  loading: boolean;
  error: string | null;
}

const initialState: SettingsState = {
  loading: false,
  error: null,
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    startLoading(state) {
      state.loading = true;
      state.error = null;
    },

    stopLoading(state) {
      state.loading = false;
    },

    setError(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    clearError(state) {
      state.error = null;
    },
  },
});

export const {
  startLoading,
  stopLoading,
  setError,
  clearError,
} = settingsSlice.actions;

export default settingsSlice.reducer;