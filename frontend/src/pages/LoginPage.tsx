import { useState } from "react";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate, Link } from "react-router-dom";

import { loginRequest } from "../api/authApi";
import { useAppDispatch } from "../hooks/reduxHooks";
import { loginSuccess } from "../store/userSlice";
import {
  startLoading,
  stopLoading,
  setError,
} from "../store/settingsSlice";

function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) return;

    dispatch(startLoading());
    try {
      const response = await loginRequest({ email, password });

      dispatch(
        loginSuccess({
          token: response.token,
          user: response.user,
        })
      );

      navigate("/tasks");
    } catch (error) {
      dispatch(
        setError(
          error instanceof Error ? error.message : "Ошибка авторизации"
        )
      );
    } finally {
      dispatch(stopLoading());
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          marginTop: 8,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Typography variant="h4">Авторизация</Typography>

        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          fullWidth
        />

        <TextField
          label="Пароль"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />

        <Button variant="contained" onClick={handleLogin}>
          Войти
        </Button>

        <Typography variant="body2" align="center">
          Нет аккаунта?{" "}
          <Link to="/register">Зарегистрироваться</Link>
        </Typography>
      </Box>
    </Container>
  );
}

export default LoginPage;
