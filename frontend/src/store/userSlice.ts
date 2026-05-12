import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserState {
  isAuth: boolean;
  isHydrated: boolean; // true after initial token check completes
  token: string | null;
  profile: User | null;
}

const initialState: UserState = {
  isAuth: false,
  isHydrated: false,
  token: localStorage.getItem("token"),
  profile: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loginSuccess(
      state,
      action: PayloadAction<{ token: string; user: User }>
    ) {
      state.isAuth = true;
      state.isHydrated = true;
      state.token = action.payload.token;
      state.profile = action.payload.user;
      localStorage.setItem("token", action.payload.token);
    },

    logout(state) {
      state.isAuth = false;
      state.isHydrated = true;
      state.token = null;
      state.profile = null;
      localStorage.removeItem("token");
    },

    // Just reads token from storage — does NOT set isAuth yet.
    // isAuth is only set after server confirms the token is valid (setProfile).
    hydrateUser(state) {
      const token = localStorage.getItem("token");
      if (token) {
        state.token = token;
      } else {
        // No token — hydration is done immediately
        state.isHydrated = true;
      }
    },

    setProfile(state, action: PayloadAction<User>) {
      state.profile = action.payload;
      state.isAuth = true;
      state.isHydrated = true;
    },

    // Called when token exists but server returns 401/403 — invalid token
    setHydrated(state) {
      state.isHydrated = true;
    },
  },
});

export const {
  loginSuccess,
  logout,
  hydrateUser,
  setProfile,
  setHydrated,
} = userSlice.actions;

export default userSlice.reducer;
