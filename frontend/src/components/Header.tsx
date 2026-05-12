import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { logout } from "../store/userSlice";

function Header() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const isAuth = useAppSelector((state) => state.user.isAuth);
  const profile = useAppSelector((state) => state.user.profile);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
          Task Manager
        </Typography>

        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          {/* О проекте доступна всем */}
          <Button color="inherit" component={Link} to="/about">
            О проекте
          </Button>

          {isAuth ? (
            <>
              <Button color="inherit" component={Link} to="/tasks">
                Задачи
              </Button>

              <Button color="inherit" component={Link} to="/completed">
                Завершенные
              </Button>

              <Button color="inherit" component={Link} to="/profile">
                Профиль
              </Button>

              <Button color="inherit" component={Link} to="/settings">
                Настройки
              </Button>

              <Typography sx={{ opacity: 0.8 }}>
                {profile?.name || "Пользователь"}
              </Typography>

              <Button color="inherit" onClick={handleLogout}>
                Выйти
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login">
                Войти
              </Button>

              <Button color="inherit" component={Link} to="/register">
                Регистрация
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
