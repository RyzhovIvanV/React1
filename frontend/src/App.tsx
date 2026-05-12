import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./hooks/reduxHooks";
import { hydrateUser, setProfile, logout, setHydrated } from "./store/userSlice";
import { getProfileRequest } from "./api/authApi";
import AppRouter from "./router/AppRouter";

function App() {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.user.token);
  const isHydrated = useAppSelector((state) => state.user.isHydrated);

  useEffect(() => {
    dispatch(hydrateUser());
  }, [dispatch]);

  useEffect(() => {
    if (!token) return;

    const loadProfile = async () => {
      try {
        const profile = await getProfileRequest();
        dispatch(setProfile(profile)); // sets isAuth=true, isHydrated=true
      } catch {
        // Token is invalid — clear it and mark hydration done
        dispatch(logout());
        dispatch(setHydrated());
      }
    };

    loadProfile();
  }, [dispatch, token]);

  if (!isHydrated) {
    return null; 
  }

  return <AppRouter />;
}

export default App;
