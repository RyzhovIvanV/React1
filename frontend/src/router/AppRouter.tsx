import { Routes, Route } from "react-router-dom";

import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ProfilePage from "../pages/ProfilePage";
import TasksPage from "../pages/TasksPage";
import CompletedTasksPage from "../pages/CompletedTasksPage";
import SettingsPage from "../pages/SettingsPage";
import AboutPage from "../pages/AboutPage";
import NotFoundPage from "../pages/NotFoundPage";

import Header from "../components/Header";
import AuthWrapper from "../layouts/AuthWrapper";
import GuestWrapper from "../layouts/GuestWrapper";
import CommonWrapper from "../layouts/CommonWrapper";

function AppRouter() {
  return (
    <CommonWrapper>
      <Header />

      <Routes>
        {}
        <Route
          path="/"
          element={
            <GuestWrapper>
              <LandingPage />
            </GuestWrapper>
          }
        />

        <Route
          path="/login"
          element={
            <GuestWrapper>
              <LoginPage />
            </GuestWrapper>
          }
        />

        <Route
          path="/register"
          element={
            <GuestWrapper>
              <RegisterPage />
            </GuestWrapper>
          }
        />

        {}
        <Route path="/about" element={<AboutPage />} />

        {}
        <Route
          path="/profile"
          element={
            <AuthWrapper>
              <ProfilePage />
            </AuthWrapper>
          }
        />

        <Route
          path="/tasks"
          element={
            <AuthWrapper>
              <TasksPage />
            </AuthWrapper>
          }
        />

        <Route
          path="/completed"
          element={
            <AuthWrapper>
              <CompletedTasksPage />
            </AuthWrapper>
          }
        />

        <Route
          path="/settings"
          element={
            <AuthWrapper>
              <SettingsPage />
            </AuthWrapper>
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </CommonWrapper>
  );
}

export default AppRouter;
