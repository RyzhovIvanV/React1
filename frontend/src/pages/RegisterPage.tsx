import { useState } from "react";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate, Link } from "react-router-dom";

import { registerRequest } from "../api/authApi";
import { useAppDispatch } from "../hooks/reduxHooks";
import { loginSuccess } from "../store/userSlice";
import {
  startLoading,
  stopLoading,
  setError,
} from "../store/settingsSlice";

function RegisterPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) return;

    dispatch(startLoading());
    try {
      const response = await registerRequest({ name, email, password });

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
          error instanceof Error ? error.message : "Ошибка регистрации"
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
        <Typography variant="h4">Регистрация</Typography>

        <TextField
          label="Имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
        />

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
        />

        <Button variant="contained" onClick={handleRegister}>
          Зарегистрироваться
        </Button>

        <Typography variant="body2" align="center">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </Typography>
      </Box>
    </Container>
  );
}

export default RegisterPage;
