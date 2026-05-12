import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../hooks/reduxHooks";

interface Props {
  children: ReactNode;
}

// Wraps guest-only pages (login, register, landing).
// If user is already authenticated, redirect them to /tasks.
function GuestWrapper({ children }: Props) {
  const isAuth = useAppSelector((state) => state.user.isAuth);

  if (isAuth) {
    return <Navigate to="/tasks" replace />;
  }

  return <>{children}</>;
}

export default GuestWrapper;
